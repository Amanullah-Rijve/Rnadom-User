import React from 'react'

function User({ data, onRefresh }) {
  const { name, phone, location, picture } = data

  return (
    <>
    <div className="container">
    <h1>Get Random User Info</h1>
    <div className='card'>
        <img src={picture.large} alt="user img" />
        <h3>{name.title} {name.first} {name.last}</h3>
        <p>📞 {phone}</p>
        <p>📍 {location.city}, {location.state}, {location.country}</p>
        <button className='refresh-btn' onClick={onRefresh}> Refresh</button>
    </div>
    </div>
    </>
  )
}

export default User
