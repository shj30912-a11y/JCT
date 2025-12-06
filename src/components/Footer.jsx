import React from 'react';
import { Globe, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-slate-400 py-8 border-t border-slate-700 print:hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-white font-bold mb-3">JCT Co., Ltd.</h3>
          <p>경상남도 함안군 칠북면 북원로 153-123</p>
          <p>대표전화: 055-587-1231 | 팩스: 055-587-1261</p>
          <p className="mt-2">Copyright © 2025 JCT. All rights reserved.</p>
        </div>
        <div>
          <h3 className="text-white font-bold mb-3">Customer Center</h3>
          <p>평일: 09:00 ~ 18:00 (주말/공휴일 휴무)</p>
          <p>이메일: sales@jct.co.kr</p>
        </div>
        <div className="flex space-x-4 items-start">
          <Globe className="w-5 h-5 hover:text-white cursor-pointer" />
          <Mail className="w-5 h-5 hover:text-white cursor-pointer" />
          <Phone className="w-5 h-5 hover:text-white cursor-pointer" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;