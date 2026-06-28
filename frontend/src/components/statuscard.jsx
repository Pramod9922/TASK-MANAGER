function StatsCard({ totalTasks, completedTasks, pendingTasks }) {
  return (
    <div >
     
      <div className="task-stats">
        <h3>Total Tasks : {totalTasks}</h3>
    <hr />
      <h3>Completed : {completedTasks}</h3>
    <hr />
      <h3>Pending : {pendingTasks}</h3>
          </div>

    <hr />
      <hr />
    </div>
  );
}

export default StatsCard;
