'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ChevronDown, X } from 'lucide-react';

function shortenLabel(label, max = 40) {
  if (!label) return '';
  return label.length > max ? label.slice(0, max) + '…' : label;
}

export default function MobileSidebar({ open, onClose, menuItems = [] }) {
  const [openItemId, setOpenItemId] = useState(null);

  const toggleItem = (id) => setOpenItemId((prev) => (prev === id ? null : id));

  const sections = (menuItems || []).map((item) => ({
    id: item.id,
    title: item.title,
    type: item.type,
    url: item.url,
    children: Array.isArray(item.children) ? item.children : [],
  }));

  const renderLink = (node, extraClasses = '') => {
    const label = shortenLabel(node.title);
    if (node.type === 'custom_link') {
      return (
        <a
          href={node.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-2 text-gray-700 hover:text-black transition ${extraClasses}`}
          onClick={onClose}
        >
          <ChevronRight size={14} className="opacity-60" />
          {label}
        </a>
      );
    }
    return (
      <Link
        href={node.url}
        className={`flex items-center gap-2 text-gray-700 hover:text-black transition ${extraClasses}`}
        onClick={onClose}
      >
        <ChevronRight size={14} className="opacity-60" />
        {label}
      </Link>
    );
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity ${
        open ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      onClick={onClose}
    >
      <aside
        className={`absolute top-0 left-0 h-full w-80 max-w-[85%] bg-white overflow-y-auto
          transition-transform duration-500 ease-out
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div>
            <h2 className="text-lg font-bold tracking-wide">TruthMatterNow</h2>
            <p className="text-xs text-gray-500 mt-0.5">Explore sections & categories</p>
          </div>
          <button onClick={onClose} className="p-2 rounded hover:bg-gray-100 transition">
            <X size={22} />
          </button>
        </div>

        <div className="px-6 py-6">
          {sections.length === 0 ? (
            <p className="text-sm text-gray-500">No menu items available.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {sections.map((section) => {
                const hasChildren = section.children.length > 0;
                const isOpen = openItemId === section.id;

                return (
                  <div key={section.id}>
                    {hasChildren ? (
                      <>
                        <button
                          onClick={() => toggleItem(section.id)}
                          className="flex items-center justify-between w-full text-left text-sm font-semibold text-gray-900 hover:text-black transition"
                        >
                          <span>{shortenLabel(section.title, 32)}</span>
                          <ChevronDown
                            size={16}
                            className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        <div
                          className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
                            isOpen ? 'max-h-96 mt-3' : 'max-h-0'
                          }`}
                        >
                          <ul className="space-y-2 pl-1">
                            {section.children.map((child) => (
                              <li key={child.id}>{renderLink(child, 'text-sm')}</li>
                            ))}
                          </ul>
                        </div>
                      </>
                    ) : (
                      <div className="mt-1">
                        <Link
                          href={section.url}
                          onClick={onClose}
                          className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-black transition"
                        >
                          {shortenLabel(section.title, 32)}
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}