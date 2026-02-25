function StudentCardDynamic(props) {
  return (
    <div>
      <h3>{props.name}</h3>
      <p>ID: {props.id}</p>
      <p>Department: {props.dep}</p>
    </div>
  );
}

export default StudentCardDynamic;