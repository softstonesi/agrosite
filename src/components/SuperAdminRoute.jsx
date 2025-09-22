import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const useAuth = () => {
  const usuarioLogado = localStorage.getItem('usuario');
  if (!usuarioLogado) {
    return { isAuthenticated: false, perfil: null };
  }
  try {
    const usuario = JSON.parse(usuarioLogado);
    return { isAuthenticated: true, perfil: usuario.perfil };
  } catch (error) {
    console.error("Erro ao parsear dados do usuário:", error);
    return { isAuthenticated: false, perfil: null };
  }
};

const SuperAdminRoute = () => {
  const { isAuthenticated, perfil } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/Login" />;
  }

  if (perfil !== 'administrador') {
    // Redireciona para o dashboard se não for administrador
    return <Navigate to="/Dashboard" />;
  }

  return <Outlet />;
};

export default SuperAdminRoute;
