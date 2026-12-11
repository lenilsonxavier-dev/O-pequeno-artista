import { artworks, initialMissions } from "../data";
import { Link } from "react-router-dom";
import { Trophy, CheckCircle2, Lock, ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";
import ArtImage from "./ArtImage";

interface MissionsListProps {
  completedMissions?: string[];
}

export default function MissionsList({ completedMissions = [] }: MissionsListProps) {
  return (
    <div className="space-y-12 max-w-4xl mx-auto pb-20">
      <div className="flex flex-col gap-4 text-center md:text-left">
        <h1 className="text-5xl font-black text-gray-900 tracking-tight">Mapa das Missões 🗺️</h1>
        <p className="text-xl text-gray-500 font-bold">Complete os desafios para ganhar estrelas e seu certificado mágico!</p>
      </div>

      <div className="space-y-6">
        {initialMissions.map((mission, idx) => {
          const artwork = artworks.find(a => a.id === mission.artworkId);
          const isCompleted = completedMissions.includes(mission.id);
          return (
            <motion.div 
              key={mission.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className={`p-8 rounded-[40px] border-4 ${isCompleted ? 'bg-green-50 border-green-200' : 'bg-white border-yellow-100 hover:border-orange-200 shadow-lg'}`}
            >
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <div className="w-24 h-24 rounded-[24px] overflow-hidden shrink-0 border-4 border-white shadow-md relative bg-yellow-50 flex items-center justify-center">
                  <ArtImage 
                    src={artwork?.imageUrl || ""} 
                    alt={artwork?.title || ""} 
                    className="w-full h-full object-cover" 
                    emoji={artwork?.emoji || "🎨"}
                    color={artwork?.color || "from-orange-400 to-yellow-400"}
                  />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 mb-2">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${mission.type === 'quiz' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>
                      {mission.type}
                    </span>
                    <span className="text-base font-black text-orange-500 flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current" /> {mission.rewardPoints}⭐
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-1">{mission.title}</h3>
                  <p className="font-bold text-gray-500 leading-snug">{mission.description}</p>
                </div>

                <div className="flex flex-col items-center sm:items-end gap-3 shrink-0 w-full sm:w-auto">
                  {isCompleted ? (
                    <div className="flex items-center gap-2 text-green-600 font-black text-lg bg-green-100 px-6 py-3 rounded-2xl border-2 border-green-200 shadow-sm animate-bounce">
                      <CheckCircle2 className="w-8 h-8 text-green-600" /> Concluído!
                    </div>
                  ) : mission.status === 'locked' ? (
                    <div className="flex items-center gap-2 text-gray-300 font-black text-lg bg-gray-50 px-6 py-3 rounded-2xl border-2 border-gray-100">
                      <Lock className="w-6 h-6" /> Bloqueado
                    </div>
                  ) : (
                    <Link 
                      to={`/artwork/${artwork?.id}`}
                      className="bg-orange-500 text-white px-10 py-4 rounded-2xl font-black text-xl hover:bg-orange-600 transition-all flex items-center gap-3 shadow-xl hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
                    >
                      JOGAR <img src="https://i.imgur.com/EqHzrZ1.jpeg" alt="Abaporu" className="w-6 h-6 rounded-full object-cover border-2 border-white animate-pulse shrink-0" referrerPolicy="no-referrer" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
