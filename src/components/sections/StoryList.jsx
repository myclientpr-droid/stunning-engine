"use client"
import StoryItems from "./StoryItems";
import { useState, useEffect } from "react";
import axios from "axios";
import Loading from "@/app/loading"

const StoryList = () => {
  const [ menu, setMenu ] = useState("All");
  const [stories, setStories] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const fetchStories = async () => {
    setLoading(true);
    try {
    const response = await axios("api/stories"); 
    const data = response.data;
    setStories(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchStories();
  }, []);
  
  if(loading) return <Loading />;
  const categories = stories ? [...new Set(stories.map(item => item?.category))] : [];
  return (
    <div>
    <div className='flex justify-center gap-6 my-10'>
      <button onClick={()=>setMenu("All")} className={menu === 'All' ? 'bg-black text-white px-4 rounded-sm': ''}>All</button>
      {
      categories.map((cate, idx) => {
        return <button key={idx} onClick={()=>setMenu(cate)} className={menu === cate ? 'bg-black text-white px-4 rounded-sm': ''}>{cate}</button>
      })}
    </div>
     <div className='flex flex-wrap justify-around gap-1 gap-y-10 m-16 xl:mx-24'>
      {stories?.filter((item)=> menu === "All" ? true : item.category === menu).map((item, index) => {
        return <StoryItems key={index} slug={item.slug} image={item.image} content={item.content} title={item.title} category={item.category} authorName={item.authorName} createdAt={item.createdAt} authorImage={item.authorImage}/>
      })}
    </div>
    </div>
    )
}

export default StoryList;