import { useState } from "react";
import { jsPDF } from "jspdf";
import { UserProfile } from "../types";
import { Download, ArrowLeft, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { resolveAudioUrl } from "../utils/quirinoAudio";

const CERT_ICON_URL = resolveAudioUrl("/assets/aistudio/Icon-App-83.5x83.5_2x_22ebbe9d.png");

function drawStar(
  doc: jsPDF,
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  points = 5
) {
  const vertices: Array<[number, number]> = [];
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    vertices.push([cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]);
  }
  const deltas: Array<[number, number]> = [];
  for (let i = 1; i < vertices.length; i++) {
    deltas.push([vertices[i][0] - vertices[i - 1][0], vertices[i][1] - vertices[i - 1][1]]);
  }
  doc.lines(deltas, vertices[0][0], vertices[0][1], [1, 1], "F", true);
}

function loadCircularBadgeDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 512;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }

        const cx = size / 2;
        const cy = size / 2;
        const outerR = size / 2 - 4;
        const innerR = outerR - 20;

        // Golden ring background
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15";
        ctx.fill();

        // Orange thin accent ring
        ctx.beginPath();
        ctx.arc(cx, cy, innerR + 6, 0, Math.PI * 2);
        ctx.fillStyle = "#f97316";
        ctx.fill();

        // Clipped circular mascot image
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        ctx.fillStyle = "#16a34a";
        ctx.fillRect(0, 0, size, size);

        const scale = Math.max((innerR * 2) / img.width, (innerR * 2) / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
        ctx.restore();

        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export default function CertificateGenerator({ profile }: { profile: UserProfile }) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const pageW = 297;
      const pageH = 210;
      const centerX = pageW / 2;

      // Background
      doc.setFillColor(255, 253, 245);
      doc.rect(0, 0, pageW, pageH, "F");

      // Outer golden border
      doc.setDrawColor(234, 179, 8);
      doc.setLineWidth(5);
      doc.rect(9, 9, pageW - 18, pageH - 18);

      // Inner orange border
      doc.setDrawColor(249, 115, 22);
      doc.setLineWidth(1.2);
      doc.rect(14.5, 14.5, pageW - 29, pageH - 29);

      // Decorative vector stars in corners (no Unicode glyph issues)
      doc.setFillColor(234, 179, 8);
      drawStar(doc, 24, 24, 4.6, 2.0);
      drawStar(doc, pageW - 24, 24, 4.6, 2.0);
      drawStar(doc, 24, pageH - 24, 4.6, 2.0);
      drawStar(doc, pageW - 24, pageH - 24, 4.6, 2.0);

      // Small flanking stars beside the badge
      doc.setFillColor(250, 204, 21);
      drawStar(doc, centerX - 28, 41, 3.2, 1.4);
      drawStar(doc, centerX + 28, 41, 3.2, 1.4);
      doc.setFillColor(249, 115, 22);
      drawStar(doc, centerX - 38, 46, 2.0, 0.9);
      drawStar(doc, centerX + 38, 46, 2.0, 0.9);

      // Pincel Mágico circular badge
      const badgeDataUrl = await loadCircularBadgeDataUrl(CERT_ICON_URL);
      if (badgeDataUrl) {
        doc.addImage(badgeDataUrl, "PNG", centerX - 18, 22, 36, 36);
      }

      // Title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(17);
      doc.setTextColor(217, 119, 6);
      doc.text("CERTIFICADO", centerX, 69, { align: "center" });

      doc.setFontSize(34);
      doc.setTextColor(234, 88, 12);
      doc.text("Pincel Mágico da Arte", centerX, 83, { align: "center" });

      // Decorative divider line
      doc.setDrawColor(250, 204, 21);
      doc.setLineWidth(1);
      doc.line(78, 90, pageW - 78, 90);

      // Celebration message
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.setTextColor(71, 85, 105);
      doc.text("Parabéns pela sua criatividade e dedicação!", centerX, 105, {
        align: "center",
      });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(13.5);
      doc.setTextColor(100, 116, 139);
      doc.text(
        "Você explorou as cores, os sons, as danças e as histórias da arte",
        centerX,
        117,
        { align: "center" }
      );

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(217, 119, 6);
      doc.text(
        `e conquistou ${profile.points} estrelas de conhecimento!`,
        centerX,
        126,
        { align: "center" }
      );

      // Writing line for the child's name: "Artista: ___________________"
      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.setTextColor(31, 41, 55);
      doc.text("Artista:", 48, 155);

      doc.setDrawColor(55, 65, 81);
      doc.setLineWidth(0.8);
      doc.line(76, 156, 249, 156);

      doc.setFont("helvetica", "italic");
      doc.setFontSize(9.5);
      doc.setTextColor(148, 163, 184);
      doc.text("(escreva seu nome aqui)", centerX + 14, 162.5, { align: "center" });

      // Footer
      const date = new Date().toLocaleDateString("pt-BR");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(71, 85, 105);
      doc.text(`Data da Aventura: ${date}`, centerX, 177, { align: "center" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(217, 119, 6);
      doc.text(
        "Artes Visuais  |  Música  |  História da Arte  |  Dança  |  Teatro  |  Cultura e Identidade",
        centerX,
        186,
        { align: "center" }
      );

      doc.save("Certificado_Pincel_Magico_da_Arte.pdf");
    } finally {
      setIsGenerating(false);
    }
  };

  const today = new Date().toLocaleDateString("pt-BR");

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 text-center pb-20">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-orange-500 font-black text-xl hover:underline mb-8"
      >
        <ArrowLeft className="w-6 h-6" /> Voltar ao Início
      </Link>

      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[44px] p-6 sm:p-10 shadow-2xl border-8 border-yellow-200 relative overflow-hidden space-y-8"
      >
        <div className="absolute top-0 left-0 w-full h-3 bg-orange-500" />

        <div className="space-y-2 pt-2">
          <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">
            BRILHANTE! 🌟
          </h2>
          <p className="text-base sm:text-xl text-gray-500 max-w-xl mx-auto font-bold leading-snug">
            Você descobriu que a arte está em todo lugar. Seu certificado está pronto para baixar e imprimir!
          </p>
        </div>

        {/* Visual Certificate Preview matching the downloaded PDF */}
        <div className="bg-[#fffdf5] border-[6px] border-yellow-500 rounded-2xl p-2 shadow-inner max-w-2xl mx-auto">
          <div className="border-2 border-orange-500 rounded-lg px-5 py-6 sm:px-10 sm:py-8 space-y-4">
            <div className="flex justify-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-yellow-400 ring-2 ring-orange-500 overflow-hidden shadow-md bg-green-600">
                <img
                  src={CERT_ICON_URL}
                  alt="Pincel Mágico"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div>
              <p className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-amber-600">
                Certificado
              </p>
              <h3 className="text-2xl sm:text-4xl font-black text-orange-600 leading-tight">
                Pincel Mágico da Arte
              </h3>
            </div>

            <div className="h-0.5 bg-yellow-400 w-36 mx-auto rounded-full" />

            <div className="space-y-1">
              <p className="text-sm sm:text-base font-extrabold text-slate-600">
                Parabéns pela sua criatividade e dedicação!
              </p>
              <p className="text-xs sm:text-sm font-bold text-slate-500">
                Você explorou as cores, os sons, as danças e as histórias da arte
              </p>
              <p className="text-xs sm:text-sm font-black text-amber-600 inline-flex items-center gap-1 justify-center">
                <Star className="w-4 h-4 fill-current text-yellow-500" />
                e conquistou {profile.points} estrelas de conhecimento!
              </p>
            </div>

            <div className="pt-4 pb-1 flex items-end gap-2 max-w-md mx-auto">
              <span className="font-black text-gray-800 text-base sm:text-lg shrink-0">
                Artista:
              </span>
              <span className="flex-1 border-b-2 border-gray-700 h-5" />
            </div>
            <p className="text-[11px] italic text-slate-400 font-semibold -mt-3">
              (espaço para escrever seu nome)
            </p>

            <div className="pt-2 space-y-1">
              <p className="text-xs font-extrabold text-slate-600">
                Data da Aventura: {today}
              </p>
              <p className="text-[10px] sm:text-[11px] font-bold text-amber-600">
                Artes Visuais • Música • História da Arte • Dança • Teatro • Cultura e Identidade
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={generatePDF}
          disabled={isGenerating}
          className="w-full max-w-xl mx-auto bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white py-5 rounded-[28px] font-black text-xl sm:text-2xl transition-all shadow-[0_8px_0_0_#c24100] active:translate-y-1 active:shadow-none flex items-center justify-center gap-3 cursor-pointer"
        >
          <Download className="w-7 h-7" />
          <span>{isGenerating ? "PREPARANDO PDF..." : "BAIXAR MEU PRÊMIO!"}</span>
        </button>
        <p className="text-orange-500 font-bold italic text-sm">
          Baixe, imprima e deixe a criança assinar o próprio certificado!
        </p>
      </motion.div>
    </div>
  );
}
