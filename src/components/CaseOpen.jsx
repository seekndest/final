export default function CaseOpen() {
  return (
    <main>
      <div className="case-info" id="cases">
        {/* Здесь будет инфа о выбранном кейсе */}
      </div>
      <div className="imga" id="imgsa">
        <div className="imgas" id="imgass">
          {/* Здесь будет крутиться рулетка с предметами */}
        </div>
        <p id="scrollStick" style={{ display: 'none' }}>|</p>
      </div>
    </main>
  );
}