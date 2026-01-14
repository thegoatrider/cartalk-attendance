import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import PinGate from "./PinGate.jsx";

export default function App() {
  const [drivers, setDrivers] = useState([]);
  const [attendance, setAttendance] = useState({});
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    fetchDrivers();
  }, []);

  async function fetchDrivers() {
    const { data } = await supabase.from("drivers").select("*");
    setDrivers(data);
  }

  const setStatus = (id, status) => {
    setAttendance({
      ...attendance,
      [id]: { ...attendance[id], status }
    });
  };

  const setNotes = (id, notes) => {
    setAttendance({
      ...attendance,
      [id]: { ...attendance[id], notes }
    });
  };

  async function saveAttendance() {
    const rows = drivers.map((d) => ({
      date: today,
      driver_id: d.id,
      status: attendance[d.id]?.status || "absent",
      notes: attendance[d.id]?.notes || ""
    }));

    await supabase.from("attendance").insert(rows);
    alert("Attendance saved ✅");
  }

  return (
    <PinGate>
      <div style={{ padding: 20 }}>
        <h1>Driver Attendance</h1>
        <p>Date: {today}</p>

        {drivers.map((d) => (
          <div key={d.id} style={{ marginBottom: 20 }}>
            <h3>{d.name}</h3>
            <button onClick={() => setStatus(d.id, "present")}>Present</button>
            <button onClick={() => setStatus(d.id, "absent")}>Absent</button>
            <br />
            <textarea
              placeholder="Notes"
              onChange={(e) => setNotes(d.id, e.target.value)}
            />
          </div>
        ))}

        <button onClick={saveAttendance}>Save Attendance</button>
      </div>
    </PinGate>
  );
}
