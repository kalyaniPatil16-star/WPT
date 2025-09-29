import React, { useState } from 'react';

const GraduateComponent = ({ data, onChange }) => (
  <div>
    <label>Degree: <input type="text" name="degree" value={data.degree} onChange={onChange} /></label><br />
    <label>Year: <input type="text" name="year" value={data.year} onChange={onChange} /></label><br />
    <label>Final Year Score: <input type="text" name="score" value={data.score} onChange={onChange} /></label><br />
    <label>University: <input type="text" name="univ" value={data.univ} onChange={onChange} /></label>
  </div>
);

const PGComponent = ({ data, onChange }) => (
  <div>
    <label>Year: <input type="text" name="year" value={data.year} onChange={onChange} /></label><br />
    <label>Thesis Subject: <input type="text" name="thesis" value={data.thesis} onChange={onChange} /></label>
  </div>
);

const UnderGradComponent = ({ data, onChange }) => (
  <div>
    <label>SSC Score: <input type="text" name="ssc" value={data.ssc} onChange={onChange} /></label><br />
    <label>HSC Score: <input type="text" name="hsc" value={data.hsc} onChange={onChange} /></label>
  </div>
);

const UserDetailsForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    education: '',
    graduate: { degree: '', year: '', score: '', univ: '' },
    pg: { year: '', thesis: '' },
    undergrad: { ssc: '', hsc: '' }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (formData.education === 'Graduate' && name in formData.graduate) {
      setFormData(prev => ({
        ...prev,
        graduate: { ...prev.graduate, [name]: value }
      }));
    } else if (formData.education === 'PG' && name in formData.pg) {
      setFormData(prev => ({
        ...prev,
        pg: { ...prev.pg, [name]: value }
      }));
    } else if (formData.education === 'UnderGrad' && name in formData.undergrad) {
      setFormData(prev => ({
        ...prev,
        undergrad: { ...prev.undergrad, [name]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div>
      <h2>User Details Form</h2>
      <label>Name: <input type="text" name="name" value={formData.name} onChange={handleChange} /></label><br />
      <label>Email: <input type="email" name="email" value={formData.email} onChange={handleChange} /></label><br />
      <label>
        Education Level:
        <select name="education" value={formData.education} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Graduate">Graduate</option>
          <option value="PG">PG</option>
          <option value="UnderGrad">UnderGrad</option>
        </select>
      </label>

      {/* Conditional Rendering */}
      {formData.education === 'Graduate' && (
        <GraduateComponent data={formData.graduate} onChange={handleChange} />
      )}
      {formData.education === 'PG' && (
        <PGComponent data={formData.pg} onChange={handleChange} />
      )}
      {formData.education === 'UnderGrad' && (
        <UnderGradComponent data={formData.undergrad} onChange={handleChange} />
      )}
    </div>
  );
};

export default UserDetailsForm;
