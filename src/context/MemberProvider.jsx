import { useEffect, useMemo, useState } from 'react'
import { MemberContext } from './memberContext'
import { demoAccount, demoMember, initialNotifications, initialPrayers } from '../data/member'

const KEY = 'carn-espace-fidele'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

// Espace fidèle simulé : connexion, profil, notifications et demandes de prière
// gardés dans le navigateur. Le Backend remplacera ce fichier (cahier des charges, section 10).
export default function MemberProvider({ children }) {
  const [state, setState] = useState(() => {
    const s = load()
    return {
      loggedIn: Boolean(s.loggedIn),
      profile: { ...demoMember, ...s.profile },
      notifications: s.notifications || initialNotifications,
      prayers: s.prayers || initialPrayers,
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Stockage indisponible : l'état reste en mémoire.
    }
  }, [state])

  const value = useMemo(() => {
    const p = state.profile
    return {
      ...state,
      user: { name: `${p.firstName} ${p.lastName}`, role: 'Fidèle', initials: `${p.firstName[0] ?? ''}${p.lastName[0] ?? ''}`.toUpperCase() },
      unread: state.notifications.filter((n) => !n.read).length,
      // Démonstration : seul le compte de démonstration est accepté.
      login: (email, password) => {
        const ok = email.trim().toLowerCase() === demoAccount.email && password === demoAccount.password
        if (ok) setState((s) => ({ ...s, loggedIn: true }))
        return ok
      },
      logout: () => setState((s) => ({ ...s, loggedIn: false })),
      updateProfile: (patch) => setState((s) => ({ ...s, profile: { ...s.profile, ...patch } })),
      markRead: (id) => setState((s) => ({ ...s, notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
      markAllRead: () => setState((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      removeNotification: (id) => setState((s) => ({ ...s, notifications: s.notifications.filter((n) => n.id !== id) })),
      addPrayer: (prayer) =>
        setState((s) => ({
          ...s,
          prayers: [{ id: Date.now(), date: new Date().toISOString().slice(0, 10), status: 'nouvelle', ...prayer }, ...s.prayers],
        })),
      resetDemo: () => setState({ loggedIn: true, profile: demoMember, notifications: initialNotifications, prayers: initialPrayers }),
    }
  }, [state])

  return <MemberContext.Provider value={value}>{children}</MemberContext.Provider>
}
