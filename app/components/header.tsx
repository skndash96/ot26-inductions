"use client"
import { useAuth } from '@/hooks/use-auth'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Header() {
  const { user, logout, loading } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success('Logged out!');
    } catch (e) {
      console.error('Logout failed', e);
      toast.error('Logout failed. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className='px-4 py-2 flex bg-[#4D2FB2] justify-between items-center gap-4'>
      <Link href="/">
        <Image src="/logo.png" alt="Logo" width={40} height={40} />
      </Link>

      {loading ? null : user ? (
        <button disabled={isLoggingOut} onClick={handleLogout} className="text-black underline disabled:no-underline">
          LOGOUT
        </button>
      ) : (
        <Link href="/apply" className="text-black underline">
          APPLY NOW
        </Link>
      )}
    </header>
  )
}
