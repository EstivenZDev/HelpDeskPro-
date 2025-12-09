"use client";

import React from "react";

interface ModalProps {
  isOpen: boolean;              
  onClose: () => void;           
  children: React.ReactNode;     
  title?: string;                
}

export const Modal: React.FC<ModalProps> = ({ isOpen, children }) => {
  if (!isOpen) return null; 
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/60 z-50">
      <div className="bg-white rounded-2xl  shadow-xl  max-h-[95vh] relative  "  onClick={(e) => e.stopPropagation()}>
        <div>{children}</div>
      </div>
    </div>
  );
};