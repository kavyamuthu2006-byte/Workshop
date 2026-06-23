function ParticipantList({ participants }) {
  return (
    <div className="table-container">
      <h2>Registered Participants</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Workshop</th>
          </tr>
        </thead>

        <tbody>
          {participants.map((person, index) => (
            <tr key={index}>
              <td>{person.name}</td>
              <td>{person.email}</td>
              <td>{person.workshop}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ParticipantList;