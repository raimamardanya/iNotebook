const express = require('express');
const router = express.Router();

const fetchuser = require('../middleware/fetchuser');
const Note = require('../models/Note');

const { body, validationResult } = require("express-validator");

//ROUTE 1:Get all the notes using:get "/api/notes/getuser".Login required
router.get('/fetchallnotes', fetchuser, async (req, res) => { // 🆕 FIX: async added

    try {
        const notes = await Note.find({ user: req.user.id }); // FIX: correct query
        res.json(notes); // FIX: send real data
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }

});

//ROUTE 2:Add a new note using: post "/api/notes/getuser".Login required
router.post('/addnote', fetchuser,
    [
        body("title").isLength({min:3}).withMessage("Enter a valid title"),
        body("description").isLength({min:5}).withMessage("Description must be atleast 5 character"),
      ],
     async (req, res) => { // 🆕 FIX: async added
        const result = validationResult(req);
            //check error:
            if (!result.isEmpty()) {
              return res.status(400).json({
                errors: result.array(),
              });
        
          }
    try {
      const { title, description, tag } = req.body;
      // ADDED NOTE CREATION
      const note = new Note({
                title,description,tag,user: req.user.id
            });
            // ADDED SAVE OPERATION
            const savedNote = await note.save();
            // MODIFIED RESPONSE
        res.json(savedNote); // FIX: send real data
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }

});
//ROUTE 3:Update an existing note using: PUT "/api/notes/updatenote".Login required
router.put('/updatenote/:id',fetchuser,async(req,res)=>{
    const{title,description,tag} = req.body;
    //create a newNote object
    const newNote = {};
    if(title) newNote.title = title;
    if(description) newNote.description = description;
    if(tag) newNote.tag = tag;

    try{
    //find the note to be updated and update it
    let note = await Note.findById(req.params.id);
    if(!note){
        return res.status(404).send("Not Found")
    }

    if(note.user.toString() !== req.user.id){
        return res.status(401).send("Not Allowed");
    }
    note = await Note.findByIdAndUpdate(
        req.params.id,
        {$set: newNote},
         {new:true}
        );
    res.json(note);

     } catch (error) {

        // ✔ handles server crash properly
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }

});

//ROUTE 4: Delete an existing note using: Delete "/api/notes/deletenote".Login required
router.delete('/deletenote/:id',fetchuser,async(req,res)=>{

    try{
    //find the note to be delete and delete it
    let note = await Note.findById(req.params.id);
    if(!note){
        return res.status(404).send("Not Found")
    }

    //Allow deletion only if user owns this note
    if(note.user.toString() !== req.user.id){
        return res.status(401).send("Not Allowed");
    }
    //Delete note
        await Note.findByIdAndDelete(req.params.id);
    //success response
    res.json({"Success": "Note has been deleted"});

     } catch (error) {

        // ✔ handles server crash properly
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }

});

module.exports = router;