const SUPABASE_URL = "https://vqseyulzarcftxocvcih.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxc2V5dWx6YXJjZnR4b2N2Y2loIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyODA1ODgsImV4cCI6MjA4OTg1NjU4OH0.a41tbi-ka2Z6A5krmsFAbbrtkUFxvMYh4E0zUAHU0Xk";

const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 🔐 Protect Page
checkUser();

async function checkUser() {
  const { data: { session } } = await client.auth.getSession();

  if (!session) {
    window.location.href = "index.html";
  } else {
    loadReminders();
  }
}

// ➕ Add Reminder
async function addReminder() {
  const title = document.getElementById("title").value;
  const time = document.getElementById("time").value;

  const { data: { user } } = await client.auth.getUser();

  if (!title || !time) {
    alert("Please fill all fields");
    return;
  }

  const { error } = await client.from("reminders").insert([
    {
      title: title,
      due_time: time,
      user_id: user.id
    }
  ]);

  if (error) {
    alert(error.message);
  }

  loadReminders();
}

// 📋 Load Reminders
async function loadReminders() {
  const { data, error } = await client
    .from("reminders")
    .select("*")
    .order("due_time", { ascending: true });

  if (error) {
    alert(error.message);
    return;
  }

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(reminder => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${reminder.title} - ${new Date(reminder.due_time).toLocaleString()}
      <button onclick="complete('${reminder.id}')">✔</button>
    `;

    list.appendChild(li);
  });
}

// ✅ Mark Completed
async function complete(id) {
  const { error } = await client
    .from("reminders")
    .update({ completed: true })
    .eq("id", id);

  if (error) alert(error.message);

  loadReminders();
}

// 🚪 Logout
async function logout() {
  await client.auth.signOut();
  window.location.href = "index.html";
}