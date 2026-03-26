import React, { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { HiArrowNarrowDown, HiArrowNarrowUp } from "react-icons/hi";
import { Link } from "react-router-dom";

const View = () => {
    const [employees, setEmployees] = useState([]);
    const [deletedEmployees, setDeletedEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("");

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("employees")) || [];
        const deleted = JSON.parse(localStorage.getItem("deletedEmployees")) || [];

        setEmployees(data);
        setDeletedEmployees(deleted);
    }, []);

    const handleDelete = (id) => {
        const deletedData = employees.find((emp) => emp.id === id);
        if (!deletedData) return;

        const updatedData = employees.filter((emp) => emp.id !== id);
        const updatedDeleteData = [...deletedEmployees, deletedData];

        localStorage.setItem("employees", JSON.stringify(updatedData));
        localStorage.setItem("deletedEmployees", JSON.stringify(updatedDeleteData));

        setEmployees(updatedData);
        setDeletedEmployees(updatedDeleteData);
    };

    const handlePermanentDelete = (id) => {
        if (!window.confirm("Permanently delete this employee?")) return;

        const updateData = deletedEmployees.filter((emp) => emp.id !== id);

        localStorage.setItem("deletedEmployees", JSON.stringify(updateData));
        setDeletedEmployees(updateData);
    };

    const handleRestore = (id) => {
        const restoreData = deletedEmployees.find((emp) => emp.id === id);
        if (!restoreData) return;

        const updatedDeleted = deletedEmployees.filter((emp) => emp.id !== id);

        const isExist = employees.some((emp) => emp.id === restoreData.id);

        const updatedEmployees = isExist
            ? employees
            : [...employees, restoreData];

        localStorage.setItem("employees", JSON.stringify(updatedEmployees));
        localStorage.setItem("deletedEmployees", JSON.stringify(updatedDeleted));

        setEmployees(updatedEmployees);
        setDeletedEmployees(updatedDeleted);
    };

    const filteredEmployees = employees.filter((emp) => {
        const matchesSearch =
            `${emp.name} ${emp.email} ${emp.department}`
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesDepartment =
            departmentFilter === "" || emp.department === departmentFilter;

        return matchesSearch && matchesDepartment;
    });

    const handleAscBySalary = () => {
        const sortedList = [...employees].sort((a, b) => {
            return a.salary - b.salary;
        })

        setEmployees(sortedList);
    }

    const handleDesBySalary = () => {
        const sortedList = [...employees].sort((a, b) => {
            return b.salary - a.salary;
        })

        setEmployees(sortedList);
    }

    const handleAscByName = () => {
        const sortedList = [...employees].sort((a, b) => {
            return a.name.localeCompare(b.name);
        })

        setEmployees(sortedList);
    }

    const handleDesByName = () => {
        const sortedList = [...employees].sort((a, b) => {
            return b.name.localeCompare(a.name);
        })

        setEmployees(sortedList);
    }

    return (
        <>
            <div className="gradient">
                <div className="p-4 sm:p-6">
                    <div className="container mx-auto space-y-6 sm:space-y-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <h2 className="text-xl sm:text-2xl font-bold">
                                Employee List
                            </h2>
                            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
                                <input
                                    type="text"
                                    placeholder="Search employee..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full sm:w-60 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                <div className="relative w-full sm:w-48">
                                    <select
                                        value={departmentFilter}
                                        onChange={(e) => setDepartmentFilter(e.target.value)}
                                        className="w-full appearance-none px-4 py-2 border rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    >
                                        <option value="">All Departments</option>
                                        <option value="HR">HR</option>
                                        <option value="IT">IT</option>
                                        <option value="Finance">Finance</option>
                                        <option value="Marketing">Marketing</option>
                                    </select>
                                    <svg
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                                <Link
                                    to="/"
                                    className="w-full sm:w-auto text-center px-4 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition shadow-sm"
                                >
                                    + Add
                                </Link>
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-lg border shadow-sm">
                            <table className="min-w-[600px] w-full text-sm sm:text-base">
                                <thead>
                                    <tr className="bg-gray-100 text-gray-700">
                                        <th className="p-3">
                                            <div className="flex items-center justify-center gap-1">
                                                <button onClick={handleAscByName} className="text-gray-500 hover:text-blue-600 transition" title="Sort Ascending">
                                                    <HiArrowNarrowUp size={16} />
                                                </button>
                                                <span className="font-medium">Name</span>
                                                <button onClick={handleDesByName} className="text-gray-500 hover:text-blue-600 transition" title="Sort Descending">
                                                    <HiArrowNarrowDown size={16} />
                                                </button>
                                            </div>
                                        </th>
                                        <th className="p-3">Email</th>
                                        <th className="p-3">Department</th>
                                        <th className="p-3">
                                            <div className="flex items-center justify-center gap-1">
                                                <button onClick={handleAscBySalary} className="text-gray-500 hover:text-blue-600 transition" title="Sort Ascending">
                                                    <HiArrowNarrowUp size={16} />
                                                </button>
                                                <span className="font-medium">Salary</span>
                                                <button onClick={handleDesBySalary} className="text-gray-500 hover:text-blue-600 transition" title="Sort Descending">
                                                    <HiArrowNarrowDown size={16} />
                                                </button>
                                            </div>
                                        </th>
                                        <th className="p-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="p-6 text-center text-gray-500">
                                                No Employees Available
                                            </td>
                                        </tr>
                                    ) : filteredEmployees.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="p-6 text-center text-gray-500">
                                                No matching employees found
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredEmployees.map((emp) => (
                                            <tr key={emp.id} className="text-center border-t hover:bg-gray-50">
                                                <td className="p-3">{emp.name}</td>
                                                <td className="p-3 break-words">{emp.email}</td>
                                                <td className="p-3">{emp.department}</td>
                                                <td className="p-3">{emp.salary}</td>

                                                <td className="p-3">
                                                    <div className="flex flex-col sm:flex-row justify-center items-center gap-2">

                                                        <Link
                                                            to={`/edit/${emp.id}`}
                                                            className="px-3 py-1 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                                        >
                                                            Edit
                                                        </Link>

                                                        <button
                                                            onClick={() => handleDelete(emp.id)}
                                                            className="px-3 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="p-4 sm:p-6">
                    <div className="container mx-auto space-y-6 sm:space-y-10">
                        <h2 className="text-xl sm:text-2xl font-bold">
                            Recently Deleted
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-[600px] w-full border text-sm sm:text-base">
                                <thead>
                                    <tr className="bg-gray-200">
                                        <th className="p-2">Name</th>
                                        <th className="p-2">Email</th>
                                        <th className="p-2">Department</th>
                                        <th className="p-2">Salary</th>
                                        <th className="p-2">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {deletedEmployees.length > 0 ? (
                                        deletedEmployees.map((emp) => (
                                            <tr key={emp.id} className="text-center border-t">
                                                <td className="p-2">{emp.name}</td>
                                                <td className="p-2 break-words">{emp.email}</td>
                                                <td className="p-2">{emp.department}</td>
                                                <td className="p-2">{emp.salary}</td>
                                                <td className="p-2">
                                                    <div className="flex flex-col sm:flex-row justify-center items-center gap-2">
                                                        <button
                                                            onClick={() => handleRestore(emp.id)}
                                                            className="px-3 py-1 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition">
                                                            Restore
                                                        </button>

                                                        <button
                                                            onClick={() => handlePermanentDelete(emp.id)}
                                                            title="Delete Permanently"
                                                            className="p-2 rounded-full border border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 transition">
                                                            <FiTrash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="p-4 text-center text-gray-500">
                                                No Deleted Data
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default View;