import React from 'react'

const Search = () => {
    return (
        <div className="search-box mt-15">
            <div className="row">
                <div className="col-9">
                      <input type="text" className="form-control no-br no-focus no-border" placeholder="" />
                </div>
                <div className="col-3">
                    <button type="button" className="btn btn-light pt-6 pr-25 pb-6 pl-25 right-aligned">Search</button>
                </div>
            </div>
            
        </div>
    )
}

export default Search
