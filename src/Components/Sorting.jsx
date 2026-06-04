function Sorting({ order, setOrder }) {
  return (
    <>
      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="">Sort By</option>
        <option value="low">Low To High</option>
        <option value="high">High To Low</option>
      </select>
    </>
  );
}

export default Sorting;
