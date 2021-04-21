
const NOT_FOUND = () => {
    return (
        <div className="container mt-80 mb-120 ">
            <div className="row text-center">
                <div className="col-md-12">
                    <div cla="error-template">
                        <h1>
                            Oops!</h1>
                        <h2>
                            404 Not Found</h2>
                        <div className="error-details">
                            Sorry, an error has occured, Requested page not found!
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default NOT_FOUND
