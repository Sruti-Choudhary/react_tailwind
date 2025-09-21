import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: '#1e1e2f',
        height: '100vh',
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1 style={{ fontSize: '4rem', marginBottom: '40px' }}>Home Page</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Cube */}
        <div
          style={buttonWrapperStyle}
          onClick={() => navigate('/cube')}
        >
          <div style={{ ...buttonLeftStyle, backgroundColor: '#2b7a90ff' }}>
            Cube
          </div>
        </div>

        {/* Disk */}
        <div
          style={buttonWrapperStyle}
          onClick={() => navigate('/disk')}
        >
          <div style={{ ...buttonLeftStyle, backgroundColor: '#2b7a90ff' }}>
            Disk
          </div>
        </div>

        {/* Clock */}
        <div
          style={buttonWrapperStyle}
          onClick={() => navigate('/clock')}
        >
          <div style={{ ...buttonLeftStyle, backgroundColor: '#2b7a90ff' }}>
            Clock
          </div>
        </div>
         
        <div
          style={buttonWrapperStyle}
          onClick={() => navigate('/weather')}
        >
          <div style={{ ...buttonLeftStyle, backgroundColor: '#2b7a90ff' }}>
            Weather
          </div>
        </div>
        
      </div>
    </div>
  );
};


const buttonWrapperStyle: React.CSSProperties = {
  display: 'flex',
  width: '280px',
  height: '60px',
  borderRadius: '30px',
  overflow: 'hidden',
  backgroundColor: 'white',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
  cursor: 'pointer',
};

const buttonLeftStyle: React.CSSProperties = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  fontWeight: 'bold',
  fontSize: '18px',
  borderTopLeftRadius: '30px',
  borderBottomLeftRadius: '30px',
};

export default Home;



