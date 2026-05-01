import { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    document: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
     ...formData,
      [name]: files? files[0] : value
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    alert(`Submitted!\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nAddress: ${formData.address}\nFile: ${formData.document?.name || 'No file'}`);
  }

  return (
    <div className="App">
      <h1>simple Form</h1>
      <form onSubmit={handleSubmit}>
        
        <div>
          <label>Name: </label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div>
          <label>Email: </label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label>Phone: </label>
          <input 
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
        </div>

        <div>
          <label>Address: </label>
          <textarea 
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
            rows="3"
            required
          />
        </div>

        <div>
          <label>Upload Document: </label>
          <input 
            type="file" 
            name="document"
            onChange={handleChange}
            accept=".pdf,.doc,.docx,.jpg,.png"
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;