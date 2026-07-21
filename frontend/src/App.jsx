import React, { useState, useEffect } from 'react';
import { FiActivity, FiBarChart, FiClock, FiDatabase, FiEdit, FiEye, FiFile, FiFolder, FiHome, FiInfo, FiList, FiLogOut, FiMessageCircle, FiPlus, FiRefreshCw, FiSettings, FiShield, FiStar, FiTrash2, FiTrendingUp, FiUser, FiUsers } from 'react-icons/fi';
import { Link, NavLink } from 'react-router-dom';
import { Disclosure } from '@headlessui/react';
import { BellIcon, MenuIcon, XIcon } from '@heroicons/react/outline';
import { Fragment } from 'react';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div>
      <Disclosure as="nav" className="bg-gray-800">
        {({ open }) => (
          <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex">
                  <div className="flex-shrink-0 flex items-center">
                    <img
                      className="block lg:hidden h-8 w-auto"
                      src="https://tailwindui.com/img/logos/workflow-mark-indigo-500.svg"
                      alt="Workflow"
                    />
                    <img
                      className="hidden lg:block h-8 w-auto"
                      src="https://tailwindui.com/img/logos/workflow-logo-indigo-500-mark-white-text.svg"
                      alt="Workflow"
                    />
                  </div>
                  <div className="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8">
                    <NavLink
                      to="/"
                      className={({ isActive }) =>
                        classNames(
                          isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                          'inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium'
                        )
                      }
                    >
                      <FiHome className="mr-2" />
                      Dashboard
                    </NavLink>
                    <NavLink
                      to="/stats"
                      className={({ isActive }) =>
                        classNames(
                          isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                          'inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium'
                        )
                      }
                    >
                      <FiBarChart className="mr-2" />
                      Statistics
                    </NavLink>
                    <NavLink
                      to="/logs"
                      className={({ isActive }) =>
                        classNames(
                          isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                          'inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium'
                        )
                      }
                    >
                      <FiFile className="mr-2" />
                      Logs
                    </NavLink>
                  </div>
                </div>
                <div className="hidden sm:ml-6 sm:flex sm:items-center">
                  <button
                    type="button"
                    className="bg-gray-800 p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                  >
                    <span className="sr-only">View notifications</span>
                    <BellIcon className="h-6 w-6" aria-hidden="true" />
                  </button>

                  <MenuIcon
                    className={classNames(
                      open ? 'hidden' : 'block',
                      'ml-3 h-6 w-6 text-gray-300 hover:text-white'
                    )}
                    aria-hidden="true"
                    onClick={() => setSidebarOpen(true)}
                  />
                  <XIcon
                    className={classNames(
                      !open ? 'hidden' : 'block',
                      'ml-3 h-6 w-6 text-gray-300 hover:text-white'
                    )}
                    aria-hidden="true"
                    onClick={() => setSidebarOpen(false)}
                  />
                </div>
              </div>
            </div>

            <Disclosure.Panel className="sm:hidden">
              <div className="pt-2 pb-3 space-y-1">
                <Disclosure.Button
                  as={NavLink}
                  to="/"
                  className={({ isActive }) =>
                    classNames(
                      isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                      'block pl-3 pr-4 py-2 text-base font-medium'
                    )
                  }
                >
                  <FiHome className="mr-2" />
                  Dashboard
                </Disclosure.Button>
                <Disclosure.Button
                  as={NavLink}
                  to="/stats"
                  className={({ isActive }) =>
                    classNames(
                      isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                      'block pl-3 pr-4 py-2 text-base font-medium'
                    )
                  }
                >
                  <FiBarChart className="mr-2" />
                  Statistics
                </Disclosure.Button>
                <Disclosure.Button
                  as={NavLink}
                  to="/logs"
                  className={({ isActive }) =>
                    classNames(
                      isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                      'block pl-3 pr-4 py-2 text-base font-medium'
                    )
                  }
                >
                  <FiFile className="mr-2" />
                  Logs
                </Disclosure.Button>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Deep Vision Insights</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="rounded-lg h-96 bg-gray-200 animate-pulse" />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;