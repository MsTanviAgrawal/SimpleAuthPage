'use client';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  const handleGoBack = () => {
    router.push('/loginPage');
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '90vh', 
      fontFamily: 'Arial, sans-serif' 
    }}>
      <h1 style={{ marginBottom: "20px", fontSize: "3rem", fontWeight: "bold" }}>Home Page</h1>
      
      <button 
        onClick={handleGoBack} 
        style={{ 
          padding: "10px 20px", 
          backgroundColor: "black", 
          color: "white", 
          border: "none", 
          borderRadius: "4px", 
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        Go Back
      </button>
    </div>
  );
}
