import React, { useEffect, useState } from "react";

const Donorlist = ({BloodGroups, donors, setDonors}) => {
  const [search, setSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("all");

  useEffect(() => {
    fetch("/donor.json")
      .then((res) => res.json())
      .then((data) => setDonors(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredDonors = donors.filter((donor) => {
    const matchSearch =
      donor.name.toLowerCase().includes(search.toLowerCase()) ||
      donor.district.toLowerCase().includes(search.toLowerCase());

    const matchBlood =
      bloodGroup === "all" || donor.bloodGroup === bloodGroup;

    return matchSearch && matchBlood;
  });

  return (
    <div className="bg-slate-900 p-6 rounded-2xl">
      <h1 className="text-xl font-semibold mb-4">Search Donors</h1>

      {/* SEARCH + FILTER */}
      <div className="flex gap-40  mb-5">
        <input
          type="text"
          placeholder="Search by name or district"
          className="input input-bordered text-white bg-gray-600"
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="select text-white bg-gray-600"
          onChange={(e) => setBloodGroup(e.target.value)}
        >
          <option value="all">All Blood Group</option>
          {
            BloodGroups.map(BloodGroup => {
              return <option value={BloodGroup} key={BloodGroup.id}>{BloodGroup}</option>

            })
          }
        </select>

        <h1> {filteredDonors.length} Donors Found </h1>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr className=" text-lg text-white">
              <th>Name</th>
              <th>Blood Group</th>
              <th>Division</th>
              <th>Number</th>
              <th>Available</th>
            </tr>
          </thead>

          <tbody>
            {filteredDonors.map((donor) => (
              <tr key={donor.id}>
                <td>
                  <p className="text-lg font-semibold">{donor.name}</p>
                  <p className="text-sm text-gray-500">{donor.id}</p>
                  </td>
                <td>{donor.bloodGroup}</td>
                <td>{donor.division}</td>
                <td>{donor.phoneNumber}</td>
                <td>
                  {donor.available ? <span className="text-green-600">Unavialable</span> : <span className="text-red-700">Unavialable</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Donorlist;