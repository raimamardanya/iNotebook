const Alert = (props) => {

    return (
        props.message && (
            <div className="container my-2">
                <div
                    className="alert alert-primary"
                    role="alert"
                >
                    {props.message}
                </div>
            </div>
        )
    );
};

export default Alert;