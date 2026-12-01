function ExpenseForm({ title, setTitle, amount, setAmount, editingId, handleAdd, handleSave }) {
    return(
        <>
        <input value={title} onChange={ (e) => setTitle(e.target.value)} placeholder='Title' />
          <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder='Amount' />
          <button onClick={editingId === null ? handleAdd : handleSave}>{editingId === null ? 'Add' : 'Save'}</button>
        </>
    )
}

export default ExpenseForm