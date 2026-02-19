"use client";
import { useState, useEffect } from "react";
import { createBrowserClient } from "@supabase/ssr";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      if (data.user) fetchBookmarks();
    };
    getUser();

    // REQUIREMENT 4: REAL-TIME UPDATES
    const channel = supabase.channel("realtime-bookmarks")
      .on("postgres_changes", { event: "*", schema: "public", table: "bookmarks" }, 
        () => fetchBookmarks()
      ).subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [supabase]);

  async function fetchBookmarks() {
    const { data } = await supabase.from("bookmarks").select("*").order("created_at", { ascending: false });
    if (data) setBookmarks(data);
  }

  const handleLogin = () => supabase.auth.signInWithOAuth({ provider: "google" });
  const handleLogout = () => supabase.auth.signOut().then(() => setUser(null));

  async function addBookmark(e: React.FormEvent) {
    e.preventDefault();
    await supabase.from("bookmarks").insert([{ url, title, user_id: user.id }]);
    setUrl(""); setTitle("");
  }

  async function deleteBookmark(id: string) {
    await supabase.from("bookmarks").delete().eq("id", id);
  }

  if (!user) return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <button onClick={handleLogin} className="bg-blue-600 text-white px-6 py-2 rounded">Login with Google</button>
    </div>
  );

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Smart Bookmarks</h1>
        <button onClick={handleLogout} className="text-red-500">Logout</button>
      </div>

      <form onSubmit={addBookmark} className="space-y-4 mb-8">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full p-2 border rounded text-black" required />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL (https://...)" className="w-full p-2 border rounded text-black" required />
        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded">Add Bookmark</button>
      </form>

      <ul className="space-y-4">
        {bookmarks.map((b) => (
          <li key={b.id} className="p-4 border rounded flex justify-between items-center bg-gray-50 text-black">
            <div>
              <p className="font-bold">{b.title}</p>
              <a href={b.url} target="_blank" className="text-blue-500 text-sm">{b.url}</a>
            </div>
            <button onClick={() => deleteBookmark(b.id)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}