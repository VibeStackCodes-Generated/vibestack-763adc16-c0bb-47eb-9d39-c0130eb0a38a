import { motion } from 'framer-motion';
import { specs } from '@/lib/product-data';

export function SpecsTab() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-xl border border-border/50"
    >
      <table className="w-full">
        <thead>
          <tr className="bg-secondary/70">
            <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">
              Specification
            </th>
            <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">
              Details
            </th>
          </tr>
        </thead>
        <tbody>
          {specs.map((spec, index) => (
            <tr
              key={spec.label}
              className={`border-t border-border/30 ${
                index % 2 === 0 ? 'bg-secondary/20' : 'bg-transparent'
              } hover:bg-secondary/40 transition-colors`}
            >
              <td className="px-5 py-3.5 text-sm font-medium text-muted-foreground">
                {spec.label}
              </td>
              <td className="px-5 py-3.5 text-sm text-foreground">
                {spec.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
