const ErrorHandle = ({error,reset}) => {
    return (
        <div className="ErrorPageContainer">
            <h3>
                {error}
            </h3>
            <button className="ErrorPageBtn" type="button" onClick={()=>reset()}>Try Again</button>
        </div>
    );
}
 
export default ErrorHandle;