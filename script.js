async function loadMembers() {
  const res = await fetch("/api/members");
  const members = await res.json();
  const list = document.getElementById("memberList");
  const select = document.getElementById("wMember");
  list.innerHTML = "";
  select.innerHTML = "<option value=''>Select Member</option>";
  members.forEach((m) => {
    list.innerHTML += `
      <li class='list-group-item d-flex justify-content-between align-items-center'>
        ${m.name} (${m.email})
        <button class='btn btn-sm btn-danger' onclick='deleteMember(${m.id})'>Delete</button>
      </li>`;
    select.innerHTML += `<option value='${m.id}'>${m.name}</option>`;
  });
}

async function loadWorkouts() {
  const res = await fetch("/api/workouts");
  const workouts = await res.json();
  const list = document.getElementById("workoutList");
  list.innerHTML = "";
  workouts.forEach((w) => {
    list.innerHTML += `
      <li class='list-group-item d-flex justify-content-between align-items-center'>
        ${w.member_name}: ${w.type} (${w.date}) - ${w.duration || 0} min
        <button class='btn btn-sm btn-danger' onclick='deleteWorkout(${w.id})'>Delete</button>
      </li>`;
  });
}

async function addMember() {
  const name = document.getElementById("mName").value;
  const email = document.getElementById("mEmail").value;
  if (!name || !email) return alert("Enter name and email");
  await fetch("/api/members", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });
  document.getElementById("mName").value = "";
  document.getElementById("mEmail").value = "";
  loadMembers();
}

async function deleteMember(id) {
  await fetch(`/api/members/${id}`, { method: "DELETE" });
  loadMembers();
  loadWorkouts();
}

async function addWorkout() {
  const member_id = document.getElementById("wMember").value;
  const date = document.getElementById("wDate").value;
  const type = document.getElementById("wType").value;
  const duration = document.getElementById("wDuration").value;
  if (!member_id || !date || !type) return alert("Fill all fields");
  await fetch("/api/workouts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ member_id, date, type, duration }),
  });
  loadWorkouts();
}

async function deleteWorkout(id) {
  await fetch(`/api/workouts/${id}`, { method: "DELETE" });
  loadWorkouts();
}

loadMembers();
loadWorkouts();
