import { jsPDF } from "jspdf";
import { UserProfile } from "../types";
import { Award, Download, ArrowLeft, CheckCircle2, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function CertificateGenerator({ profile }: { profile: UserProfile }) {
  const generatePDF = () => {
    const doc = new jsPDF({
      orientation: "landscape",
    });

    const primaryColor = "#f97316"; // orange-500
    const secondaryColor = "#eab308"; // yellow-500
    
    // Background and Borders
    doc.setFillColor(255, 253, 245);
    doc.rect(0, 0, 297, 210, "F");
    
    doc.setDrawColor(secondaryColor);
    doc.setLineWidth(8);
    doc.rect(10, 10, 277, 190);
    
    doc.setDrawColor(primaryColor);
    doc.setLineWidth(2);
    doc.rect(15, 15, 267, 180);

    // Decorative Stars
    doc.setFontSize(30);
    doc.setTextColor(secondaryColor);
    doc.text("★", 25, 30);
    doc.text("★", 272, 30);
    doc.text("★", 25, 190);
    doc.text("★", 272, 190);

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(45);
    doc.setTextColor(primaryColor);
    doc.text("CERTIFICADO MÁGICO", 148.5, 60, { align: "center" });
    doc.text("DE ARTE", 148.5, 75, { align: "center" });

    // Body
    doc.setFontSize(22);
    doc.setTextColor(80, 80, 80);
    doc.text("Parabéns, grande artista:", 148.5, 100, { align: "center" });

    doc.setFontSize(38);
    doc.setTextColor(0, 0, 0);
    doc.text(profile.displayName.toUpperCase(), 148.5, 125, { align: "center" });

    doc.setFontSize(18);
    doc.setTextColor(100, 100, 100);
    const date = new Date().toLocaleDateString('pt-BR');
    doc.text(
      `Você explorou as cores do Brasil e os segredos dos grandes artistas!\nConquistou ${profile.points} estrelas de conhecimento!`,
      148.5, 
      145, 
      { align: "center" }
    );

    // Footer
    doc.setFontSize(14);
    doc.text(`Data da Aventura: ${date}`, 148.5, 175, { align: "center" });
    
    doc.setFontSize(28);
    doc.setTextColor(primaryColor);
    doc.text("PEQUENOS ARTISTAS DO QUIRINO! ✨", 148.5, 195, { align: "center" });

    doc.save(`Certificado_Mágico_Arte_${profile.displayName}.pdf`);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 text-center pb-20">
      <Link to="/" className="inline-flex items-center gap-2 text-orange-500 font-black text-xl hover:underline mb-12">
        <ArrowLeft className="w-6 h-6" /> Voltar ao Início
      </Link>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[60px] p-16 shadow-2xl border-8 border-yellow-200 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-4 bg-orange-500" />
        
        <div className="bg-yellow-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <Award className="w-16 h-16 text-orange-500" />
        </div>

        <h2 className="text-5xl font-black text-gray-900 mb-6 tracking-tight">BRILHANTE! 🌟</h2>
        <p className="text-2xl text-gray-500 mb-10 max-w-xl mx-auto font-bold leading-tight">
          Você descobriu que a arte está em todo lugar, da nossa terra até as telas dos museus. Seu prêmio está pronto!
        </p>

        <div className="bg-orange-50 rounded-[40px] p-8 mb-10 border-4 border-dashed border-orange-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="text-xs font-black text-orange-400 uppercase tracking-widest mb-1">Mestre da Arte</p>
              <p className="font-black text-gray-800 text-3xl">{profile.displayName}</p>
            </div>
            <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-sm border-2 border-orange-100">
              <div className="text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase">Estrelas</p>
                <div className="flex items-center gap-1 text-orange-500 font-black text-2xl">
                   <Star className="w-5 h-5 fill-current" /> {profile.points}
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={generatePDF}
          className="w-full bg-orange-500 text-white py-6 rounded-[32px] font-black text-2xl hover:bg-orange-600 transition-all shadow-[0_10px_0_0_#c24100] active:translate-y-1 active:shadow-none mb-4 flex items-center justify-center gap-4"
        >
          <Download className="w-8 h-8" /> BAIXAR MEU PRÊMIO!
        </button>
        <p className="text-orange-400 font-bold italic">Baixe e mostre para sua família e amigos!</p>
      </motion.div>
    </div>
  );
}
