"use client";

// composant enfant (ex: CommentsBlock) plante,on affiche le "fallback" à la place, SANS faire planter le reste
// de la page.
import React from "react";

type Props = {
  children: React.ReactNode;
  fallback: React.ReactNode;
};

type State = {
  hasError: boolean;
};

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    // Dès qu'une erreur est détectée dans les enfants, on bascule
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // On log l'erreur côté serveur/console pour le debug
    console.error("Erreur capturée dans un bloc du dashboard :", error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;  // Le bloc a planté -> on affiche le fallback
    }
    return this.props.children; // Tout va bien -> on affiche normalement le contenu
  }
}
