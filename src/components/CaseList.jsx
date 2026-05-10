export default function CaseList() {
  const cases = [
    { id: 'big-john', name: 'Биг джон', price: '1$' },
    { id: 'Bubna', name: 'Бубновое возмездие', price: '3$' },
    { id: 'Touse', name: 'Операция туза', price: '5$' },
    { id: 'Gaben', name: 'Подгон от габена', price: '10$' },
    { id: 'big-johnTWO', name: 'Биг джон', price: '1$' },
    { id: 'BubnaTWO', name: 'Бубновое возмездие', price: '3$' },
    { id: 'TouseTWO', name: 'Операция туза', price: '5$' },
    { id: 'GabenTWO', name: 'Подгон от габена', price: '10$' }
  ];
  return (
    <div className="case-frame">
      <div className="case-list">
        {cases.map((c) => (
          <article key={c.id} id={c.id}>
            <img src="images/case.png" alt="" />
            <h3>{c.name}</h3>
            <p>4 предмета</p>
            <p className="cost">{c.price}</p>
          </article>
        ))}
      </div>
    </div>
  );
}