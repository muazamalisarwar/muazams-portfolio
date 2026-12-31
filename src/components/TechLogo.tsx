const logos: Record<string, string> = {
  Python: 'python', FastAPI: 'fastapi', TensorFlow: 'tensorflow',
  'scikit-learn': 'scikitlearn', Pandas: 'pandas', NumPy: 'numpy',
  'React.js': 'react', 'Node.js': 'nodedotjs', 'Git/GitHub': 'github', Firebase: 'firebase',
};

export default function TechLogo({ name }: { name: string }) {
  const logo = logos[name];
  return logo ? <img src={`/logos/${logo}.svg`} width={16} height={16} alt="" aria-hidden="true" className="tech-logo" /> : null;
}
