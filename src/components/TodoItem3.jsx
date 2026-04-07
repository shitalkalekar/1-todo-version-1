function TodoItem3(){

  let todoNAme ='Revise HTML';
  let todoDate = '04/04/2026';

  return (
    <div className="container ">
      <div className="row kg-row">
        <div className="col-6">{todoNAme}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button type="button" className="btn btn-danger kg-button">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem3;