function ExpenseItem(props) {
  return <p>{props.title}: {props.amount} <button onClick={props.onEdit}>Edit</button><button onClick={props.onDelete}>Delete</button></p>
}
export default ExpenseItem