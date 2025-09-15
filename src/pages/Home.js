import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const handleChecklist = () => {
        navigate('/checklist');
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
            backgroundColor: '#f0f2f5'
        }}>
            <button
                style={{ margin: '10px', padding: '16px 32px', fontSize: '18px', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#1976d2', color: 'white', border: 'none' }}
                onClick={handleChecklist}
            >
                Go to Checklist
            </button>
            <button
                style={{ margin: '10px', padding: '16px 32px', fontSize: '18px' , borderRadius: '5px', cursor: 'pointer', backgroundColor: '#1976d2', color: 'white', border: 'none' }}
            >
                Second Button
            </button>
        </div>
    );
};

export default Home;