function DaftarTugas({ tugas }) {
  return (
    <div className="list-group">
      <div className="list-group-item active">
        <strong>DAFTAR TUGAS</strong>
      </div>

      {tugas.map((item, index) => (
        <div
          key={index}
          className="list-group-item list-group-item-action"
        >
          {item}
        </div>
      ))}
    </div>
  );
}
