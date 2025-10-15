import { useState } from "react"

function Input() {
    // one state for all input fields
    const [form, setForm] = useState({
        name: "",
        age: "",
        email: "",
        phone: "",
        address: "",
    });

    const [display, setDisplay] = useState([]);

    // handle change for any input
    function handleChange(e) {
        const {name, value} = e.target;
        setForm((prev) => {
           return {...prev, [name]: value};
        })
    }

    function click() {
        // simple validation: stop if any field is empty
        if (!form.name.trim() || !form.age.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim()) {
            return;
        }

        // add new entry to display
        setDisplay((prev) => [...prev, { ...form} ]);

        // reset form
        setForm({
            name: "",
            age: "",
            email: "",
            phone: "",
            address: "",
        });
    }

    function remove(index) {
        setDisplay((prev) => prev.filter((_, i) => i !== index));
    }

    return (
        <div className="w-full h-screen bg-slate-200 p-5">
            <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className="border-black m-2 border p-1"
            />
            <input
                type="number"
                name="age"
                placeholder="Age"
                value={form.age}
                onChange={handleChange}
                className="border-black m-2 border p-1"
            />
            <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="border-black m-2 border p-1"
            />
            <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                className="border-black m-2 border p-1"
            />
            <input
                type="text"
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                className="border-black m-2 border p-1"
            />

            <button className="bg-slate-600 px-5 py-1 text-white" onClick={click}>
                Add
            </button>

            {display.length > 0 && (
                <div>
                    {display.map((item, i) => (
                        <div key={i} className="p-3 m-3 bg-zinc-300 w-64 text-center rounded">
                            <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => remove(i)}>
                                delete
                            </button>
                            <div className="mt-2 text-left">
                                <p><strong>Name:</strong> {item.name}</p>
                                <p><strong>Age:</strong> {item.age}</p>
                                <p><strong>Email:</strong> {item.email}</p>
                                <p><strong>Phone:</strong> {item.phone}</p>
                                <p><strong>Address:</strong> {item.address}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Input;
