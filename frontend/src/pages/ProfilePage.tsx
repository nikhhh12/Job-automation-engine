import React from 'react'
import { useStore } from '../store'

export default function ProfilePage() {
  const profile = useStore(state => state.profile)

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Profile & Skills Repository</h2>
        <p className="text-muted-foreground mt-1">Manage your base text repository for AI matching and application synthesis.</p>
      </div>

      <div className="bg-card border border-border p-8 rounded-xl shadow-sm">
        <h3 className="text-xl font-semibold mb-6">Personal Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">Full Name</label>
            <input type="text" value={profile?.name} readOnly className="w-full bg-muted/50 border border-border rounded-md px-4 py-2 text-foreground focus:ring-2 focus:ring-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">Email</label>
            <input type="email" value={profile?.email} readOnly className="w-full bg-muted/50 border border-border rounded-md px-4 py-2 text-foreground focus:ring-2 focus:ring-primary outline-none" />
          </div>
        </div>
      </div>

      <div className="bg-card border border-border p-8 rounded-xl shadow-sm">
        <h3 className="text-xl font-semibold mb-6">Semantic Vector Basis (Skills)</h3>
        <div className="flex flex-wrap gap-2">
          {profile?.skills.map((skill, index) => (
            <span key={index} className="px-3 py-1 bg-primary/10 text-primary font-medium rounded-full text-sm border border-primary/20">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border p-8 rounded-xl shadow-sm">
        <h3 className="text-xl font-semibold mb-6">Experience Extracted (Parsed PDF)</h3>
        <textarea rows={6} readOnly value={profile?.experience} className="w-full bg-muted/50 border border-border rounded-md px-4 py-3 text-foreground focus:ring-2 focus:ring-primary outline-none text-sm font-mono"></textarea>
      </div>
    </div>
  )
}
