import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { modules, totalQuestions } from '@/data/course'
import { knowledgeChapters } from '@/data/knowledge'
import { QUESTION_COUNT } from '@/data/questionMeta'
import { useCardStore } from '@/hooks/useCardStore'
import { useMastered } from '@/hooks/useMastered'
import { Button } from '@/components/ui/button'

// 驾驶舱依赖题库数据，按需加载，首页首屏不再背题库
const StudyCockpit = lazy(() => import('@/components/StudyCockpit'))

const studySteps = [
  { title: '搭建框架', description: '先看六大课程板块，理解知识之间的关系' },
  { title: '深入笔记', description: '进入章节导学，把重点概念逐个吃透' },
  { title: '记忆巩固', description: '用闪卡与自测查漏补缺，形成长期记忆' },
]

export default function Hero() {
  const { state } = useCardStore()
  const { count } = useMastered()
  // 有任何学习记录即视为老用户：展示驾驶舱；否则保留新用户引导
  const hasProgress = Object.keys(state).length > 0 || count > 0

  return (
    <section id="top" className="border-b border-neutral-200">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className={hasProgress ? '' : 'grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]'}>
          <div>
            <p className="mb-5 inline-flex rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-500">
              CHFP 二级 · 完整学习路径
            </p>
            <h1 className="text-display max-w-2xl sm:text-5xl sm:leading-[1.15]">
              CHFP 二级理财规划师
              <span className="mt-1 block text-neutral-400">知识学习站</span>
            </h1>
            <p className="text-body mt-5 max-w-xl text-base">
              六大课程板块搭骨架，章节笔记填血肉，闪卡与自测巩固记忆。内容同步自 Notion 学习库，打开即学。
            </p>
            {!hasProgress && (
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/flashcards">开始闪卡记忆</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/quiz">自测刷题</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/concepts">逛逛概念图鉴</Link>
                </Button>
              </div>
            )}
            <dl className="mt-9 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-neutral-200 pt-6 sm:grid-cols-4">
              {[
                ['课程板块', modules.length],
                ['章节笔记', knowledgeChapters.length],
                ['闪卡题量', QUESTION_COUNT],
                ['配套习题', totalQuestions.toLocaleString()],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-neutral-500">{label}</dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight text-neutral-900">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {!hasProgress && (
            <aside className="card p-6" aria-label="推荐学习路径">
              <h2 className="text-base font-semibold text-neutral-900">推荐学习路径</h2>
              <p className="mt-1 text-sm leading-relaxed text-neutral-500">从零开始，按这个顺序稳步推进。</p>
              <ol className="mt-6 space-y-5">
                {studySteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-medium text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium text-neutral-900">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-500">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-neutral-200 pt-4 text-xs text-neutral-400">
                先框架、再笔记、后刷题
              </p>
            </aside>
          )}
        </div>

        {hasProgress && (
          <Suspense fallback={null}>
            <StudyCockpit />
          </Suspense>
        )}
      </div>
    </section>
  )
}
