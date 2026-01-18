const root = ReactDOM.createRoot(document.getElementById('root'));

const tugas = [
    "meresume buku",
    "Membuat Project ReactJS Pertama",
    "mempelajari komponen dan props",
    "mempelajari state dan event handling",
];

function App() {
    return (
        <>
            <nav className="navbar bg-dark">
                <div className="container-fluid">
                    <a className="navbar-brand text-white" href="#">learning ReactJS</a>
                </div>
            </nav>
            <div className=" container"> 
                <TombolCounter />
                <div className="row mt-4 gap-3">
                    <div className="col-sm-6 col-xl-3">
                        <KartuProduk 
                        image="https://d1yutv2xslo29o.cloudfront.net/product/variant/photo/3ab1b87b-fd68-4317-aab8-90a80bb1e5f8.jpg"
                        title="Kanawa waist bag"
                        price="289000"
                        />
                    </div> 
                    <div className="col-sm-6 col-xl-3">
                        <KartuProduk 
                        image="https://cdn.getswift.asia/unsafe/658x658/filters:format(webp):quality(80)/https://backoffice.urbanicon.co.id/media/catalog/product/cache/2d3881d822608e84b7bafd1def8736a5/5/s/5s24-1_1.jpg"
                        title="Lily shoulder bag black"
                        price="13000000"
                        />
                    </div>
                    <div className="col-sm-6 col-xl-3">
                        <KartuProduk 
                        image="https://torch.id/cdn/shop/files/misanhoneycombblacksquare_2.jpg?v=1757300799"
                        title="Misan sling bag"
                        price="13000000"
                        />
                    </div>
                    <div className="col-sm-6 col-xl-3"> DaftarTugas
                        <DaftarTugas tugas={tugas} />
                    <div className="col-sm-6 col-xl-3"/> FormLogin
                        <FormLogin tugas={tugas} />
                    </div>
                </div>
            </div>
        </>
    );
}
root.render(<App />);