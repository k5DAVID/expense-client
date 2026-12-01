import ExpenseItem from './ExpenseItem'
function ExpenseList({ expenses, handleDelete, handleEdit }) {
    return(
        <>
        {expenses.map((e) => (
          <ExpenseItem key={e.id} title={e.title} amount={e.amount} onDelete={() => handleDelete(e.id)} onEdit={() => handleEdit(e)} />
         ))}
        </>
    )
}

export default ExpenseList