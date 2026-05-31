import { useState } from 'react'
import type { Profile } from '../data'
import { initials, compact } from '../lib/format'

interface Props {
  profile: Profile
}

export function ProfileHeader({ profile }: Props) {
  const [following, setFollowing] = useState(false)
  const followers = profile.followers + (following ? 1 : 0)

  return (
    <header className="profile">
      <Avatar name={profile.name} src={profile.avatarUrl} />

      <div className="profile__id">
        <h1 className="profile__name">{profile.name}</h1>
        <p className="profile__role">{profile.role}</p>
      </div>

      <p className="profile__bio">{profile.bio}</p>

      <div className="profile__meta">
        <span>
          <strong>{compact(followers)}</strong> followers
        </span>
        <span className="dot" aria-hidden="true">
          ·
        </span>
        <span>
          <strong>{profile.notesCount}</strong> notes
        </span>
        <span className="dot" aria-hidden="true">
          ·
        </span>
        <span className="profile__handle">@{profile.handle}</span>
      </div>

      <div className="profile__actions">
        <button
          type="button"
          className={following ? 'btn btn--ghost' : 'btn btn--solid'}
          aria-pressed={following}
          onClick={() => setFollowing((f) => !f)}
        >
          {following ? 'Following' : 'Follow'}
        </button>
        <button type="button" className="btn btn--ghost">
          Message
        </button>
      </div>
    </header>
  )
}

function Avatar({ name, src }: { name: string; src?: string }) {
  // Track load failure so a broken URL also falls back to initials.
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return (
      <img
        className="avatar"
        src={src}
        alt={name}
        width={72}
        height={72}
        onError={() => setFailed(true)}
      />
    )
  }

  return (
    <div className="avatar avatar--fallback" role="img" aria-label={name}>
      {initials(name)}
    </div>
  )
}
