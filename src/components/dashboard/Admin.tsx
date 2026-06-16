import React from 'react';

export default function Admin() {
  return (
    <div className="flex-1 w-full h-full p-6">
      <iframe 
        src="/admin.html" 
        className="w-full h-full border-0 rounded-lg shadow-lg bg-gray-50"
        title="Admin Panel"
      />
    </div>
  );
}
