function TodoItem2(){

  let todoName ='Revise JS';
  let todoDate = '04/04/2026';

  return (
    <div className="container ">
      <div className="row kg-row">
        <div className="col-6">{todoName}</div>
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
export default TodoItem2;