import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  groupMaps,
  projects,
  type MapNode,
  type Project,
  type ProjectGroup,
} from '@/data/content';

const GROUPS: ProjectGroup[] = ['Ploomes', 'Tergo', 'Pessoal'];

function edgePath(a: MapNode, b: MapNode) {
  const ax = a.x + a.w / 2;
  const ay = a.y + a.h / 2;
  const bx = b.x + b.w / 2;
  const by = b.y + b.h / 2;

  if (a.y > b.y && a.x < b.x) {
    return `M ${a.x + a.w} ${ay} L ${bx} ${ay} L ${bx} ${b.y + b.h}`;
  }
  return `M ${ax} ${ay} L ${bx} ${by}`;
}

export function ProductMap({
  selected,
  setSelected,
}: {
  selected: number;
  setSelected: (n: number) => void;
}) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const currentProject: Project = projects[selected] ?? projects[0];
  const currentMap = groupMaps[currentProject.group];
  const nodeById = Object.fromEntries(currentMap.nodes.map((n) => [n.id, n]));

  const selectedNode: MapNode | null =
    selectedNodeId && nodeById[selectedNodeId] ? nodeById[selectedNodeId] : null;

  const activeNodes = new Set<string>(
    selectedNode ? [selectedNode.id] : currentProject.nodes,
  );

  const projectsInGroupForNode = selectedNode
    ? projects.filter(
        (p) => p.group === currentProject.group && p.nodes.includes(selectedNode.id),
      )
    : [];

  const handleSelectProject = (index: number) => {
    setSelected(index);
    setSelectedNodeId(null);
  };

  const handleNodeClick = (id: string) => {
    setSelectedNodeId((prev) => (prev === id ? null : id));
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % projects.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + projects.length) % projects.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = projects.length - 1;
    else return;
    e.preventDefault();
    tabsRef.current[next]?.focus();
  };

  return (
    <section id="projetos" className="section" aria-labelledby="projetos-title">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="t-label m-0">01 — Projetos</p>
          <h2 id="projetos-title" className="t-section mt-3">
            Produtos e projetos<span style={{ color: 'var(--brand)' }}>.</span>
          </h2>
          <p className="t-lead mt-4">
            Escolha um projeto para ver as peças em que atuei, ou clique em uma peça do mapa para ver onde ela entra.
          </p>
        </motion.div>

        {/* Horizontal product tabs grouped by company with sliding red highlight */}
        <motion.div
          role="tablist"
          aria-label="Projetos"
          className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-4"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {GROUPS.map((group) => {
            const groupItems = projects
              .map((p, idx) => ({ p, idx }))
              .filter(({ p }) => p.group === group);

            return (
              <div key={group} className="flex flex-col gap-2">
                <span className="t-label" style={{ fontSize: '0.6875rem' }}>
                  {group}
                </span>
                <div className="flex flex-wrap gap-2">
                  {groupItems.map(({ p, idx }) => {
                    const isSelected = !selectedNode && idx === selected;
                    const isHighlightedByNode =
                      selectedNode !== null &&
                      p.group === currentProject.group &&
                      p.nodes.includes(selectedNode.id);

                    return (
                      <button
                        key={p.id}
                        ref={(el) => {
                          tabsRef.current[idx] = el;
                        }}
                        id={`tab-${p.id}`}
                        role="tab"
                        type="button"
                        aria-selected={isSelected}
                        aria-controls="painel-projeto"
                        tabIndex={idx === selected ? 0 : -1}
                        onClick={() => handleSelectProject(idx)}
                        onKeyDown={(e) => onTabKeyDown(e, idx)}
                        data-testid={`tab-project-${p.id}`}
                        className="relative cursor-pointer transition-colors"
                        style={{
                          minHeight: 40,
                          padding: '8px 14px',
                          borderRadius: 6,
                          fontSize: '0.875rem',
                          fontWeight: 650,
                          fontFamily: 'var(--app-font-sans)',
                          background: isHighlightedByNode
                            ? 'var(--surface-raised)'
                            : 'rgba(16, 21, 34, 0.55)',
                          color: isSelected
                            ? 'var(--on-brand)'
                            : isHighlightedByNode
                              ? 'var(--text-primary)'
                              : 'var(--text-secondary)',
                          border: `1px solid ${
                            isSelected || isHighlightedByNode
                              ? 'var(--brand)'
                              : 'var(--border-subtle)'
                          }`,
                        }}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="active-project-tab"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-[5px]"
                            style={{ background: 'var(--brand)', zIndex: 0 }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-[1]">{p.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Main framed showcase: context-specific SVG map on left + animated detail panel on right */}
        <motion.div
          id="painel-projeto"
          role="tabpanel"
          aria-labelledby={`tab-${currentProject.id}`}
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-6 border grid grid-cols-1 lg:grid-cols-12 overflow-hidden glass-surface"
          style={{
            borderRadius: 10,
            boxShadow: '0 22px 56px -16px rgb(0 0 0 / 0.45)',
          }}
        >
          {/* Desktop context-specific SVG architecture diagram */}
          <div className="hidden lg:flex lg:col-span-8 map-dots relative border-r p-5 flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="t-label flex items-center gap-2" style={{ fontSize: '0.6875rem' }}>
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full pulse-dot"
                  style={{ background: 'var(--brand)' }}
                />
                Contexto · {currentProject.group === 'Pessoal' ? 'Club Penguin Avalanche' : currentProject.group}
              </span>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Clique em uma peça para filtrar
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.group}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                className="relative w-full my-auto"
                style={{
                  aspectRatio: `${currentMap.viewW} / ${currentMap.viewH}`,
                }}
              >
                {/* SVG connector lines with animated flowing dashes */}
                <svg
                  viewBox={`0 0 ${currentMap.viewW} ${currentMap.viewH}`}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {currentMap.edges.map(([fromId, toId]) => {
                    const fromNode = nodeById[fromId];
                    const toNode = nodeById[toId];
                    if (!fromNode || !toNode) return null;

                    const isEdgeActive = selectedNode
                      ? fromId === selectedNode.id || toId === selectedNode.id
                      : activeNodes.has(fromId) && activeNodes.has(toId);

                    return (
                      <path
                        key={`${fromId}-${toId}`}
                        d={edgePath(fromNode, toNode)}
                        fill="none"
                        stroke={isEdgeActive ? 'var(--brand)' : 'var(--border-subtle)'}
                        strokeWidth={isEdgeActive ? 2 : 1.15}
                        className={isEdgeActive ? 'edge-flow' : undefined}
                        opacity={isEdgeActive ? 0.95 : 0.5}
                      />
                    );
                  })}
                </svg>

                {/* Interactive node boxes */}
                {currentMap.nodes.map((node, nodeIdx) => {
                  const isActive = activeNodes.has(node.id);
                  const isFocusedNode = selectedNode?.id === node.id;
                  const isWideBar = node.w > 500;

                  return (
                    <motion.button
                      key={node.id}
                      type="button"
                      onClick={() => handleNodeClick(node.id)}
                      aria-pressed={isFocusedNode}
                      data-testid={`node-${currentProject.group.toLowerCase()}-${node.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: isActive ? 1 : 0.44, y: 0 }}
                      whileHover={{ scale: isWideBar ? 1.008 : 1.025, y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{
                        duration: 0.26,
                        delay: nodeIdx * 0.035,
                        ease: [0.2, 0.8, 0.2, 1],
                      }}
                      className={`absolute text-left cursor-pointer overflow-hidden transition-colors ${
                        isActive ? 'map-node-active' : ''
                      } ${isWideBar ? 'flex items-center justify-between gap-4' : ''}`}
                      style={{
                        left: `${(node.x / currentMap.viewW) * 100}%`,
                        top: `${(node.y / currentMap.viewH) * 100}%`,
                        width: `${(node.w / currentMap.viewW) * 100}%`,
                        height: `${(node.h / currentMap.viewH) * 100}%`,
                        padding: isWideBar ? '10px 16px' : '12px 14px',
                        borderRadius: 6,
                        background: isFocusedNode
                          ? 'rgba(229, 72, 77, 0.18)'
                          : isActive
                            ? 'rgba(14, 19, 32, 0.95)'
                            : 'rgba(16, 21, 34, 0.52)',
                        border: `1.5px solid ${
                          isActive ? 'var(--brand)' : 'var(--border-subtle)'
                        }`,
                      }}
                    >
                      <span
                        className="block font-semibold leading-tight"
                        style={{
                          fontSize: '0.86rem',
                          color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                        }}
                      >
                        {node.title}
                      </span>
                      <span
                        className={`block font-mono leading-snug ${isWideBar ? '' : 'mt-2'}`}
                        style={{
                          fontSize: '0.7rem',
                          color: isActive ? 'var(--text-secondary)' : 'var(--text-muted)',
                        }}
                      >
                        {node.stack}
                      </span>
                    </motion.button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right detail panel */}
          <div className="lg:col-span-4 p-6 flex flex-col justify-between gap-6">
            <AnimatePresence mode="wait">
              {selectedNode ? (
                <motion.div
                  key={`node-${selectedNode.id}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="t-label" style={{ color: 'var(--brand-text)' }}>
                      Peça · {currentProject.group}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId(null)}
                      className="btn-text text-xs font-mono cursor-pointer"
                      style={{ minHeight: 28 }}
                    >
                      Voltar ao projeto
                    </button>
                  </div>
                  <h3 className="t-card mt-2">{selectedNode.title}</h3>
                  <p className="font-mono text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                    {selectedNode.stack}
                  </p>
                  <p className="t-small mt-4">{selectedNode.summary}</p>

                  <p className="t-label mt-6 mb-3">
                    Onde entra ({projectsInGroupForNode.length})
                  </p>
                  <ul className="list-none p-0 m-0 flex flex-col gap-2">
                    {projectsInGroupForNode.map((p) => {
                      const idx = projects.findIndex((item) => item.id === p.id);
                      return (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectProject(idx)}
                            className="w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 border rounded cursor-pointer card-interactive"
                            style={{
                              background: 'var(--surface-raised)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-primary)',
                              fontSize: '0.875rem',
                              fontWeight: 600,
                            }}
                          >
                            <span>
                              {p.title}
                              <span
                                className="block font-normal text-xs"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {p.subtitle}
                              </span>
                            </span>
                            <ArrowRight
                              aria-hidden
                              className="w-4 h-4 flex-none"
                              style={{ color: 'var(--brand-text)' }}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ) : (
                <motion.div
                  key={`proj-${currentProject.id}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-11 h-11 rounded-md flex items-center justify-center font-mono font-semibold text-sm flex-none"
                      style={{
                        background: 'var(--brand)',
                        color: 'var(--on-brand)',
                        boxShadow: '0 8px 20px -6px rgba(229, 72, 77, 0.55)',
                      }}
                      aria-hidden="true"
                    >
                      {currentProject.monogram}
                    </div>
                    <div className="min-w-0">
                      <h3
                        className="m-0 font-bold leading-snug"
                        style={{ fontSize: '1.1875rem', letterSpacing: '-0.02em' }}
                        data-testid={`text-project-title-${currentProject.id}`}
                      >
                        {currentProject.title}
                      </h3>
                      <p className="t-small mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {currentProject.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs m-0" style={{ color: 'var(--text-muted)' }}>
                      {currentProject.role} · {currentProject.period}
                    </p>
                    {currentProject.link && (
                      <a
                        href={currentProject.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs px-2 py-0.5 rounded border no-underline transition-colors"
                        style={{
                          color: 'var(--brand-text)',
                          borderColor: 'rgba(229, 72, 77, 0.45)',
                          background: 'rgba(229, 72, 77, 0.08)',
                        }}
                        data-testid={`link-external-${currentProject.id}`}
                      >
                        {currentProject.link.label}
                        <ArrowUpRight aria-hidden className="w-3.5 h-3.5" />
                        <span className="sr-only">(abre em nova aba)</span>
                      </a>
                    )}
                  </div>

                  <p className="t-label mt-6 mb-3">O que eu fiz</p>
                  <ul className="list-none p-0 m-0 flex flex-col gap-3">
                    {currentProject.built.map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.26, delay: i * 0.06 }}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <Check
                          aria-hidden
                          className="w-4 h-4 mt-1 flex-none"
                          style={{ color: 'var(--brand-text)' }}
                        />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <ul
                    className="mt-6 flex flex-wrap gap-1.5 list-none p-0 m-0"
                    aria-label="Tecnologias"
                  >
                    {currentProject.technologies.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile/tablet context-specific node list */}
            <div className="lg:hidden border-t pt-5">
              <p className="t-label m-0 mb-3">
                Peças em {currentProject.group === 'Pessoal' ? 'CP Avalanche' : currentProject.group} (toque para filtrar)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentMap.nodes.map((node) => {
                  const isActive = activeNodes.has(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleNodeClick(node.id)}
                      aria-pressed={selectedNode?.id === node.id}
                      className="text-left p-3 rounded border cursor-pointer transition-colors"
                      style={{
                        background: isActive ? '#0E1320' : 'transparent',
                        borderColor: isActive ? 'var(--brand)' : 'var(--border-subtle)',
                        opacity: isActive ? 1 : 0.45,
                      }}
                    >
                      <span
                        className="block text-sm font-semibold"
                        style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-muted)' }}
                      >
                        {node.title}
                      </span>
                      <span
                        className="block font-mono text-xs mt-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {node.stack}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        <p className="font-mono text-xs mt-3 mb-0" style={{ color: 'var(--text-muted)' }}>
          Mapa conceitual da minha atuação em cada contexto. Não representa a arquitetura interna real de nenhuma empresa.
        </p>
      </div>
    </section>
  );
}
