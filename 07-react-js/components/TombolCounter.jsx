function TombolCounter() {
        const [Jumlah, setJumlah] = React.useState(0);
        const [Like, setLike] = React.useState(0);

        return (
            <div className="container mt-4">
                <h3>Tombol Counter</h3>
                <h5>Jumlah: {Jumlah}</h5>
                <button className="btn btn-primary me-2"onClick={() => setJumlah(Jumlah + 1)}>Tambah Jumlah</button>
                <button className="btn btn-secondary" onClick={() => setJumlah(Jumlah - 1)}>Kurangi Jumlah</button>
                <button className="btn btn-dark mt-4 d-block" onClick={() => setLike(Like + 1)}>Like 😍 {Like}</button>
            </div>
        )
}
    
   