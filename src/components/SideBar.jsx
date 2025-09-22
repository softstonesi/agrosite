import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Accordion from './Accordion';
import '../assets/styles/SideBar.css';
import { AiFillProduct } from "react-icons/ai";
import { GrDocumentConfig } from "react-icons/gr";
import { IoIosExit } from "react-icons/io";
import { HiDocumentReport } from "react-icons/hi";
import { useLogout } from '../hooks/useLogout';
import { HiDocument } from "react-icons/hi";
import { HiUserCircle } from "react-icons/hi";
import { HiSearch, HiUpload } from "react-icons/hi";

export default function Sidebar() {
  const logout = useLogout();
  const [userProfile, setUserProfile] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const usuarioLogado = localStorage.getItem('usuario');
    if (usuarioLogado) {
      try {
        const usuario = JSON.parse(usuarioLogado);
        setUserProfile(usuario.perfil);
      } catch (error) {
        console.error('Erro ao parsear dados do usuário:', error);
      }
    }
  }, []);

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
    logout();
  };

  const cancelLogout = () => {
    setShowLogoutModal(false);
  };

  const hasAccess = userProfile === 'administrador' || userProfile === 'tecnico';
  const canManageUsers = userProfile === 'administrador';

  return (
    <div className="sidebar">
      <nav>

        <img src="./assets/images/logo.jpg" className="img-logo" alt="logo" />


        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
          <AiFillProduct className="icon" /> Painel
        </NavLink>
        {/* <NavLink to="/Configuracoes" className={({ isActive }) => isActive ? 'active' : ''}>
          <GrDocumentConfig className="icon" /> Configurações
        </NavLink> */}
        <NavLink to="/Relatorios" className={({ isActive }) => isActive ? 'active' : ''}>
          <HiDocumentReport className="icon" /> Relatórios
        </NavLink>
        <NavLink to="/Consultar/familias" className={({ isActive }) => isActive ? 'active' : ''}>
          <HiSearch className="icon" /> Consultar
        </NavLink>

        {hasAccess && (
          <>
            <NavLink to="/ImportarDados" className={({ isActive }) => isActive ? 'active' : ''}>
              <HiUpload className="icon" /> Importar Dados
            </NavLink>
           
            <Accordion title={<> <HiDocument className="icon" />Cadastro</>}>
              {canManageUsers && (
                <NavLink to="/CadastroUsuario" className={({ isActive }) => isActive ? 'active' : ''}>
                  Cad. Usuarios
                </NavLink>
              )}
              <NavLink to="/CadastroFamilia" className={({ isActive }) => isActive ? 'active' : ''}>
                Cad. Famílias
              </NavLink>
              {/* <NavLink to="/CadastroPropriedade" className={({ isActive }) => isActive ? 'active' : ''}>
                Cad. Propriedades
              </NavLink> */}
              <NavLink to="/CadastroPovoado" className={({ isActive }) => isActive ? 'active' : ''}>
                Cad. Povoados
              </NavLink>
              <NavLink to="/CadastroRegiaoCultura" className={({ isActive }) => isActive ? 'active' : ''}>
                Cad. Região/Cultura
              </NavLink>
              <NavLink to="/CadastroVisita" className={({ isActive }) => isActive ? 'active' : ''}>
                Cad. Visita/Produção
              </NavLink>
            </Accordion>
          </>
        )}

        {userProfile ? (
          <NavLink to="/perfil" className={({ isActive }) => isActive ? 'active' : ''}>
            <HiUserCircle className="icon"/>Perfil
          </NavLink>
        ) : (
          <NavLink to="/Login" className={({ isActive }) => isActive ? 'active' : ''}>
            <HiUserCircle className="icon"/>Login
          </NavLink>
        )}
      </nav>

      <button onClick={handleLogoutClick}><IoIosExit className="icon" /> Sair</button>

      {/* Modal de confirmação de logout */}
      {showLogoutModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            textAlign: 'center',
            minWidth: '300px'
          }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>Confirmar Saída</h3>
            <p style={{ marginBottom: '1.5rem', color: '#666' }}>
              Tem certeza que deseja sair do sistema?
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button 
                onClick={cancelLogout}
                style={{
                  padding: '0.5rem 1rem',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  backgroundColor: 'white',
                  color: '#333',
                  cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
              <button 
                onClick={confirmLogout}
                style={{
                  padding: '0.5rem 1rem',
                  border: 'none',
                  borderRadius: '4px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
