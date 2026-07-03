import { useState } from 'react'
import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { FaWallet } from "react-icons/fa";
import { FaArrowTrendDown } from "react-icons/fa6"
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaCirclePlus } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { FaClipboardList } from "react-icons/fa";
import ExpenseChart from './components/ExpenseChart'
import {
  FaUtensils,
  FaBus,
  FaShoppingBag,
  FaLightbulb,
  FaFilm,
  FaHeartbeat,
  FaBook,
  FaBriefcase
} from "react-icons/fa";

function App() {



  const [transaction, setTransaction] = useState(() => {
    const saved = localStorage.getItem("transaction");
    return saved ? JSON.parse(saved) : [];
  });
  const categoryTotals = transaction.reduce((acc, item) => {
    console.log(item)
    if (item.type === "expenses") {
      acc[item.category] = (acc[item.category] || 0) + Number(item.amount);
    }
    return acc;
  }, {});

  const charData = Object.keys(categoryTotals).map((key) => ({
    name: key,
    value: categoryTotals[key]

  }))

  const totalExpense = charData.reduce((total, item) => {
    return total + Number(item.value);
  }, 0)
  console.log(charData);
  console.log(totalExpense)
  const getCategoryIcon = (category) => {
  switch (category) {
    case "🍔 Food":
      return <FaUtensils />;
    case "🚌 Transport":
      return <FaBus />;
    case "🛍 Shopping":
      return <FaShoppingBag />;
    case "💡 Bills":
      return <FaLightbulb />;
    case "🎬 Entertainment":
      return <FaFilm />;
    case "🏥 Healthcare":
      return <FaHeartbeat />;
    case "📚 Education":
      return <FaBook />;
    case "💼 Salary":
      return <FaBriefcase />;
    default:
      return <FaWallet />;
  }
};

  const COLORS = [
    "#22c55e",
    "#3b82f6",
    "#f97316",
    "#eab308",
    "#a855f7",
    "#ef4444",
  ];
  useEffect(() => {
    localStorage.setItem("transaction", JSON.stringify(transaction));
  }, [transaction]);


  const [form, setForm] = useState({
    tittle: "",
    amount: "",
    category: "",
    type: "",
    date: "",
  })
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all")

  const totalIncome = transaction
    .filter((item) => item.type === "income")
    .reduce((total, item) => total += item.amount, 0);
  const totalExpenses = transaction
    .filter((item) => item.type === "expenses")
    .reduce((total, item) => total += item.amount, 0);
  const totalBalance = totalIncome - totalExpenses;


  const handleAdd = () => {


    if (form.tittle.trim() === "") {
      alert("Please enter tittle");
      return;

    }
    if (form.amount === "" || Number(form.amount) <= 0) {
      alert("please enter a valid amount");
      return;
    }
    if (form.type === "") {
      alert("please select transaction type");
      return;


    }
    if (form.date === "") {
      alert("please select a date");
      return;
    }
    if (form.category === "") {
      alert("please select category");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount)
    }
    console.log(newTransaction);
    setTransaction([...transaction, newTransaction]);
    setForm({
      tittle: "",
      amount: "",
      category: "",
      type: "",
      date: "",

    })

  }



  const handleDelete = (id) => {

    let updatedTransaction = transaction.filter((item) => item.id !== id)
    setTransaction(updatedTransaction);


  }

  const filteredTransaction = transaction.filter((item) => {
    const matchesSearch = item.tittle.toLowerCase().includes(search.toLowerCase())

    const matchesFilter = filter === "all" || item.type == filter;

    return matchesSearch && matchesFilter;

  });


  return (
    <>
      <Navbar />
      <div className='min-h-screen overflow-hidden  rounded-md'>
        <div className='flex '>
          <div className='flex flex-col md:flex-row w-full   '>
            <div className=' flex-1 bg-green-300/20 text-green-900 rounded-lg space-y-3 m-4 p-3 shadow-md hover:shadow-xl hover:translate-y-1 border border-gray-300'>
              <h1 className=''>TOTAL BALANCE</h1>
              <div className='flex items-center justify-between'>
                <p className='text-2xl font-bold'> ₹ {totalBalance}</p>
                <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center">
                  <FaWallet className="text-green-600 text-xl" />
                </div>
              </div>

              <h2 className='text-black'>All accounts balance</h2>
            </div>
            <div className=' flex-1 bg-green-300/20 shadow-md hover:shadow-xl hover:translate-y-1 text-green-900 rounded-lg space-y-3 m-4 p-3  border border-gray-300 '>
              <h1 className=''>TOTAL INCOME</h1>
              <div className='flex items-center justify-between'>
                <p className='text-2xl font-bold'> ₹ {totalIncome}</p>
                <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center">
                  <FaArrowTrendUp className="text-green-600 text-xl" />
                </div>
              </div>

              <h2 className='text-black'>All income</h2>
            </div>

            <div className=' flex-1 bg-red-300/20 shadow-md hover:shadow-xl hover:translate-y-1 text-red-600 rounded-lg space-y-3 m-4 p-3 border border-gray-300  '>
              <h1 className=''>TOTAL EXPENSE</h1>
              <div className='flex items-center justify-between'>
                <p className='text-2xl font-bold'> ₹ {totalExpenses}</p>
                <div className="w-12 h-12 bg-red-300 rounded-full flex items-center justify-center">
                  <FaArrowTrendDown className="text-red-600 text-xl" />
                </div>


              </div>
              <h2 className='text-black'>All expenses</h2>
            </div>
          </div>




        </div>
        <div className='flex flex-col lg:flex-row items-center justify-between  rounded-md m-2 gap-3'>
          <div className=' flex-1 left w-full lg:w-1/2 h-90  border border-gray-300 text-sm space-y-3 flex-col'>
            <div className='flex items-center gap-3 m-3 '>
              <FaCirclePlus className='text-2xl text-green-700' />
              <h1 className='font-bold text-xl '>Add New Transaction</h1>
            </div>
            <div className='mx-2 p-1 space-y-1'>
              <h2 className=' font-bold'>Tittle</h2>
              <input value={form.tittle} onChange={(e) => setForm({ ...form, tittle: e.target.value })} className='border focus:outline-none focus:ring-2 focus:ring-green-500 border-gray-400 w-full  text-gray-700 h-9 rounded-lg' type="text" placeholder='Enter tittle (e.g. Salary.Groceries) ' />
              <h2 className=' font-bold'>Amount</h2>
              <input value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className='border focus:outline-none focus:ring-2 focus:ring-green-500 border-gray-400 w-full  text-gray-700 h-9 rounded-lg' type="text" placeholder='Enter Amount' />

            </div>
            <div className='flex flex-col md:flex-row gap-4 mx-2 '>
              <div className='flex-1 space-y-1 '>
                <h2 className='font-bold'>Category</h2>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className=" w-full md:w-48 h-8 border border-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-lg"
                >
                  <option value="🍔 Food">🍔 Food</option>
                  <option value="🍔 Food">🍔 Food</option>
                  <option value="🚌 Transport">🚌 Transport</option>
                  <option value="🛍 Shopping">🛍 Shopping</option>
                  <option value="💡 Bills">💡 Bills</option>
                  <option value="🎬 Entertainment">🎬 Entertainment</option>
                  <option value="🏥 Healthcare">🏥 Healthcare</option>
                  <option value="📚 Education">📚 Education</option>
                  <option value="💼 Salary">💼 Salary</option>
                </select>
              </div>
              <div className='flex-1 space-y-1'>
                <h2 className='font-bold'>Type</h2>
                <div className='flex flex-col md:flex-row focus:outline-none focus:ring-2 focus:ring-green-500 gap-4 mx-2 '>
                  <input checked={form.type === "income"} onChange={(e) => setForm({ ...form, type: e.target.value })} type="radio" name='type' value='income' />Income
                  <input checked={form.type === "expenses"} onChange={(e) => setForm({ ...form, type: e.target.value })} type="radio" name='type' value='expenses' />Expenses
                </div>
              </div>

            </div>
            <div className=' mx-2'>
              <h1 className='font-bold'>Date</h1>
              <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className='focus:outline-none focus:ring-2 focus:ring-green-500 w-full md:w-60 border border-gray-400 rounded-lg' type="date" name="" id="" />
            </div>
            <div>
              <button onClick={handleAdd} className='bg-green-800 hover:bg-green-900 w-[90%] font-semibold transition-all duration-200  mx-9 text-white cursor-pointer  h-8 flex items-center justify-center rounded-lg'>Add Transaction</button>
            </div>
          </div>

          <div className="right flex-1  w-full lg:w-1/2  h-90  border mx-3 border-gray-300 rounded-lg p-4">
            <h1 className='font-bold text-xl'>Expense Overveiw</h1>
            <h3>Category-wise spending</h3>

            <div className="flex  items-center justify-center gap-8">



              {/* Pie Chart */}
              <ExpenseChart data={charData} />

              {/* Category List */}
              <div className="flex flex-col gap-4 flex-1">

                {charData.map((item, index) => (

                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >

                    {/* Category */}
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: COLORS[index % COLORS.length],
                        }}
                      ></div>

                      <p className='leading-5 whitespace-nowrap m-0 '>{item.name}</p>
                    </div>

                    {/* Amount */}
                    <span className="w-20 text-right">
                      ₹{item.value}
                    </span>

                    {/* Percentage */}
                    <span className="w-16 text-right font-semibold">
                      {((item.value / totalExpense) * 100).toFixed(1)}%
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>
        </div>

        <div className='flex flex-col md:flex-row md:items-center md:justify-between w-full border m-2  rounded-md h-16 border-gray-300'>
          <div className='flex  items-center justify-center  h-10 border border-gray-300 mx-4'>
            < FaSearch className='mx-3' />
            <input value={search} onChange={(e) => setSearch(e.target.value)} className=' w-xl border-0 placeholder:text-gray-400 focus:ring-2 focus:ring-green-500 ' type="text" placeholder='Search transaction...' />
          </div>
          <div className=' flex item-center gap-3 mr-50 '>
            <h1 className='font-bold '>Filter by:</h1>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg p-1"
            >
              <option value="all">All Transactions</option>
              <option value="income">Income</option>
              <option value="expenses">Expenses</option>
            </select> </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center gap-2">
            <FaWallet />
            <span className="text-xl font-bold text-gray-800">Recent Transactions</span>
               <div className="divide-y divide-gray-100"></div>
          </div>
          <div className="divide-y divide-gray-300">
            {filteredTransaction.length === 0 ? (

              <div className="py-10 text-center">
                <h2 className="text-xl font-bold text-gray-500">
                  📭 No Transactions Found
                </h2>

                <p className="text-gray-400">
                  Add your first transaction.
                </p>
              </div>
            ) :
              (
                filteredTransaction.map((item, index) => (
                  <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center md:justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex item-center justify-center text-lg ${
                        item.type==="income"?"bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                      }`}>
                        {getCategoryIcon(item.category)}
                            </div>



                      <div className=''>
                        <h4 className="font-bold text-gray-800">{item.tittle} </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`px-2 py-1 text-xs rounded-full font-medium ${item.type === "income"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                              }`}
                          >
                            {item.type}
                          </span>

                          <span className="text-xs text-gray-500">
                            {item.date}
                          </span>
                        </div>

                        <p className="text-xs text-gray-500 mt-1">
                          {item.category}
                        </p>

                      </div>

                    </div>
                    <div className="flex justify-between md:justify-end items-center gap-6 w-full md:w-auto">
                      <span
                        className={`font-bold text-lg ${item.type === "income"
                            ? "text-green-600"
                            : "text-red-600"
                          }`}
                      >
                        {item.type === "income" ? "+" : "-"}₹
                        {item.amount.toLocaleString()}
                      </span>


                      <div className="flex gap-2">
                        <button onClick={() => {
                         

                          setTransaction(transaction.filter((_, i) => i !== index));
                        }}
                          className="p-2 text-gray-400  cursor-pointer hover:text-blue-600 hover:bg-blue-50 rounded-md"><svg xmlns="http://w3.org" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg></button>
                        <button onClick={() => handleDelete(item.id)} className="p-2 cursor-pointer text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md"><svg xmlns="http://w3.org" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /></svg></button>
                      </div>
                    </div>


                  </div>
                ))
              )}



          </div> </div>

      </div>
      <Footer />
    </>
  )
}

export default App
