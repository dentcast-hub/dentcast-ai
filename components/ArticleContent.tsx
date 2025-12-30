
import React from 'react';
import { ArticleSection } from '../types';

interface Props {
  sections: ArticleSection[];
}

const ArticleContent: React.FC<Props> = ({ sections }) => {
  return (
    <div className="space-y-10">
      {sections.map((section, idx) => (
        <section 
          key={idx} 
          className={`p-6 rounded-2xl border transition-all duration-300 ${
            section.type === 'intro' ? 'bg-blue-50 border-blue-100' :
            section.type === 'positive' ? 'bg-green-50 border-green-100' :
            section.type === 'negative' ? 'bg-red-50 border-red-100' :
            'bg-slate-100 border-slate-200'
          }`}
        >
          <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${
            section.type === 'intro' ? 'text-blue-800' :
            section.type === 'positive' ? 'text-green-800' :
            section.type === 'negative' ? 'text-red-800' :
            'text-slate-800'
          }`}>
            <span className="w-2 h-8 rounded-full bg-current opacity-20"></span>
            {section.title}
          </h2>
          <div className="space-y-3">
            {section.content.map((p, pIdx) => (
              <p key={pIdx} className="text-slate-700 leading-relaxed text-justify">
                {p}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default ArticleContent;
