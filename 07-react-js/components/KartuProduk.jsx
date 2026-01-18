function KartuProduk(props) {
        return (
        <div className="card" style={{width: '18rem'}}>
            <img src={props.image} />
            <div className="card-body">
                <h5 className="card-title">{props.title}</h5>
                    <p className="card-text">{props.price}</p>
                <a href="#" className="btn btn-primary">Go somewhere</a>
            </div>
        </div>
        )
}