import { useState } from "react";

function Tab({ active, onClick, children, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 24px",
        fontSize: 14,
        fontWeight: active ? 700 : 400,
        color: active ? "#fff" : "#666",
        background: active ? color : "transparent",
        border: active ? "none" : "1px solid #ddd",
        borderRadius: 8,
        cursor: "pointer",
        transition: "all 0.2s",
      }}
    >
      {children}
    </button>
  );
}

function Dot({ color }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: 4,
        background: color,
        marginRight: 8,
        flexShrink: 0,
      }}
    />
  );
}

function TagBadge({ color, children }) {
  return (
    <span
      style={{
        background: color,
        color: "#fff",
        fontSize: 10,
        fontWeight: 600,
        padding: "2px 8px",
        borderRadius: 4,
      }}
    >
      {children}
    </span>
  );
}

function PillBadge({ color, children }) {
  return (
    <span
      style={{
        background: color,
        color: "#fff",
        fontSize: 12,
        fontWeight: 600,
        padding: "4px 12px",
        borderRadius: 20,
      }}
    >
      {children}
    </span>
  );
}

function Card({ children, style: s = {} }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        padding: 12,
        marginBottom: 8,
        border: "1px solid #eee",
        ...s,
      }}
    >
      {children}
    </div>
  );
}

function SectionDivider() {
  return <div style={{ height: 1, background: "#e8e6e0", margin: "0 24px" }} />;
}

function SectionLabel({ children }) {
  return (
    <div
      style={{
        fontSize: 12,
        letterSpacing: 3,
        color: "#8b7355",
        fontWeight: 500,
        marginBottom: 8,
      }}
    >
      {children}
    </div>
  );
}

/* ─── RFP 원안 탭 ─── */
function RfpOriginalView() {
  return (
    <div>
      <div style={{ display: "flex", gap: 20 }}>
        {/* 1차년도 */}
        <div
          style={{
            flex: 1,
            background: "#fafafa",
            borderRadius: 12,
            padding: 20,
            border: "1px solid #e8e8e8",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <PillBadge color="#3b6fb5">1차년도</PillBadge>
            <span style={{ fontSize: 13, color: "#888" }}>
              11.31억 · 약 7개월
            </span>
          </div>
          {[
            {
              tag: "구축",
              tagColor: "#e85d30",
              name: "국민추천제",
              desc: "분석→설계→구현→시험 (11월 오픈)",
            },
            {
              tag: "설계",
              tagColor: "#3b6fb5",
              name: "국가인재DB",
              desc: "요구정의 · 분석 · 설계까지만",
            },
            {
              tag: "설계",
              tagColor: "#7b61b8",
              name: "DB재설계/분류체계",
              desc: "분류체계 정립 · DB구조 설계",
            },
            {
              tag: "설계",
              tagColor: "#d4537e",
              name: "AI 시스템",
              desc: "요구정의 · 아키텍처 설계 초기",
            },
          ].map((r, i) => (
            <Card key={i}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 4,
                }}
              >
                <TagBadge color={r.tagColor}>{r.tag}</TagBadge>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{r.name}</span>
              </div>
              <div style={{ fontSize: 12, color: "#888" }}>{r.desc}</div>
            </Card>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            color: "#ccc",
            fontSize: 24,
          }}
        >
          →
        </div>

        {/* 2차년도 */}
        <div
          style={{
            flex: 1,
            background: "#fafafa",
            borderRadius: 12,
            padding: 20,
            border: "1px solid #e8e8e8",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <PillBadge color="#b87a1d">2차년도</PillBadge>
            <span style={{ fontSize: 13, color: "#888" }}>
              42.79억 · 12개월
            </span>
          </div>
          {[
            {
              tag: "구현",
              tagColor: "#3b6fb5",
              name: "국가인재DB 구축",
              desc: "구현 · 테스트 · 데이터이관 · 시험운영",
            },
            {
              tag: "구현",
              tagColor: "#d4537e",
              name: "AI 시스템 구축",
              desc: "모델 개발 · 구현 · 테스트 · 시험운영",
            },
            {
              tag: "이관",
              tagColor: "#7b61b8",
              name: "데이터 이관",
              desc: "509GB · 173테이블 전체 마이그레이션",
            },
            {
              tag: "운영",
              tagColor: "#059669",
              name: "시범운영·안정화",
              desc: "전체 시스템 통합 · 서비스 전환",
            },
          ].map((r, i) => (
            <Card key={i}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 4,
                }}
              >
                <TagBadge color={r.tagColor}>{r.tag}</TagBadge>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{r.name}</span>
              </div>
              <div style={{ fontSize: 12, color: "#888" }}>{r.desc}</div>
            </Card>
          ))}
        </div>
      </div>

      <div
        style={{
          background: "#fef2f2",
          borderRadius: 8,
          padding: 14,
          marginTop: 16,
          borderLeft: "3px solid #dc2626",
        }}
      >
        <div style={{ fontSize: 13, color: "#991b1b", fontWeight: 500 }}>
          원안의 구조적 문제 — 1차년도가 끝나면 "설계 문서"만 남는다.
          국민추천제는 현행 2세대 DB(비표준 데이터) 위에서 오픈된다.
        </div>
      </div>
    </div>
  );
}

/* ─── 제안 전략 탭 ─── */
function ProposalView() {
  return (
    <div>
      <div style={{ display: "flex", gap: 20 }}>
        {/* 1차년도 */}
        <div
          style={{
            flex: 1,
            borderRadius: 12,
            padding: 20,
            border: "2px solid #059669",
            background: "#f8fdf9",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <PillBadge color="#059669">1차년도</PillBadge>
            <span style={{ fontSize: 12, color: "#059669", fontWeight: 600 }}>
              데이터 기반 확보 + 서비스 완전체
            </span>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: 14,
              marginBottom: 10,
              border: "1px solid #d1fae5",
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#059669",
                marginBottom: 8,
              }}
            >
              STEP 1 — DB 이관 (핵심 데이터)
            </div>
            {[
              "인물 기본정보 39만건 표준화 이관",
              "NCS 기반 분류체계 재설계 + 39만명 재분류",
              "기관·직위 코드화 (표준코드 전환)",
              "추천 이력 + 사용자 인증 이관",
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  fontSize: 12,
                  color: "#374151",
                  marginBottom: 3,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Dot color="#059669" />
                {t}
              </div>
            ))}
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: 14,
              border: "1px solid #d1fae5",
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#059669",
                marginBottom: 8,
              }}
            >
              STEP 2 — AP 구현 (완전체)
            </div>
            {[
              "국민추천제 홈페이지 (11월 오픈)",
              "기수록 매칭 엔진 (정확한 데이터 기반)",
              "추천현황 대시보드·통계",
              "인물정보 기본 검색 + 관리자 기능",
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  fontSize: 12,
                  color: "#374151",
                  marginBottom: 3,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Dot color="#059669" />
                {t}
              </div>
            ))}
          </div>

          <div
            style={{
              background: "#059669",
              borderRadius: 6,
              padding: 10,
              marginTop: 10,
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: 12, color: "#fff", fontWeight: 600 }}>
              작동하는 서비스 + 깨끗한 데이터 + AI 학습 기반
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
          }}
        >
          <div
            style={{
              fontSize: 10,
              color: "#999",
              writingMode: "vertical-rl",
              letterSpacing: 1,
            }}
          >
            입력→출력
          </div>
          <div style={{ fontSize: 24, color: "#8b7355" }}>→</div>
        </div>

        {/* 2차년도 */}
        <div
          style={{
            flex: 1,
            borderRadius: 12,
            padding: 20,
            border: "2px solid #d4537e",
            background: "#fdf8fa",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <PillBadge color="#d4537e">2차년도</PillBadge>
            <span style={{ fontSize: 12, color: "#d4537e", fontWeight: 600 }}>
              AI 모델 개발 + 플랫폼 완성
            </span>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: 14,
              marginBottom: 10,
              border: "1px solid #f5d0e0",
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#d4537e",
                marginBottom: 8,
              }}
            >
              STEP 3 — DB 추가 이관
            </div>
            {[
              "상세 이력 (학력·경력·자격) 2,200만건",
              "성과·핵심인재·통계 데이터 10억건",
              "외부 연계 15개 기관 자동화",
              "비정형 데이터 파이프라인",
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  fontSize: 12,
                  color: "#374151",
                  marginBottom: 3,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Dot color="#d4537e" />
                {t}
              </div>
            ))}
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: 14,
              border: "1px solid #f5d0e0",
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#d4537e",
                marginBottom: 8,
              }}
            >
              STEP 4 — AP 신규 구현 (각각 독립)
            </div>
            {[
              "AI 인재추천 모델 (직위별 적합도)",
              "LLM+RAG 대화형 검색",
              "생성형AI 요약보고서",
              "헤드헌팅·성과관리·직접검색·통계",
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  fontSize: 12,
                  color: "#374151",
                  marginBottom: 3,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Dot color="#d4537e" />
                {t}
              </div>
            ))}
          </div>

          <div
            style={{
              background: "#d4537e",
              borderRadius: 6,
              padding: 10,
              marginTop: 10,
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: 12, color: "#fff", fontWeight: 600 }}>
              차세대 국가인재DB 완전체 + AI 인재추천
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#f0fdf4",
          borderRadius: 8,
          padding: 14,
          marginTop: 16,
          borderLeft: "3px solid #059669",
        }}
      >
        <div style={{ fontSize: 13, color: "#166534", fontWeight: 500 }}>
          핵심 — 1차년도에 데이터를 먼저 정비하고 그 위에 서비스를 올린다.
          "고도화"가 아니라 각 AP를 독립 단위로 구현한다.
        </div>
      </div>
    </div>
  );
}

/* ─── 메인 App ─── */
export default function App() {
  const [view, setView] = useState("rfp");

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        color: "#1a1a1a",
        lineHeight: 1.6,
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", padding: "48px 24px 40px" }}>
        <div
          style={{
            fontSize: 12,
            letterSpacing: 4,
            color: "#8b7355",
            fontWeight: 500,
            marginBottom: 16,
          }}
        >
          PROPOSAL STRATEGY
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px" }}>
          차세대 국가인재DB 사업 추진전략 비교
        </h1>
        <p style={{ fontSize: 15, color: "#888", margin: 0 }}>
          RFP 원안 vs 2단계 이관 · AP 분리 전략
        </p>
        <div
          style={{
            width: 48,
            height: 2,
            background: "#8b7355",
            margin: "20px auto 0",
          }}
        />
      </div>

      {/* Section 1: Tab comparison */}
      <div style={{ padding: "0 24px 48px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          <Tab
            active={view === "rfp"}
            onClick={() => setView("rfp")}
            color="#991b1b"
          >
            RFP 원안
          </Tab>
          <Tab
            active={view === "proposal"}
            onClick={() => setView("proposal")}
            color="#059669"
          >
            제안 전략
          </Tab>
        </div>
        {view === "rfp" ? <RfpOriginalView /> : <ProposalView />}
      </div>

      <SectionDivider />

      {/* Section 2: Why data first */}
      <div style={{ padding: "48px 24px" }}>
        <SectionLabel>WHY DATA FIRST</SectionLabel>
        <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 8px" }}>
          현행 DB 위에 서비스를 올리면
        </h2>
        <p style={{ fontSize: 14, color: "#888", margin: "0 0 24px" }}>
          국민추천제가 참조하는 데이터의 현재 상태
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          {[
            {
              title: "기관명 비표준",
              stat: "제각각",
              desc: "OO대학교 / OO대 / OO University — 같은 기관이 3개로 분리",
              result: "기수록 매칭 실패",
            },
            {
              title: "분류체계 비체계적",
              stat: "31개 단일",
              desc: "NCS 기반이 아닌 자체 분류, 신산업 분류기준 부재",
              result: "검색·통계 부정확",
            },
            {
              title: "직위·직급 혼용",
              stat: "구분 없음",
              desc: "총장(직위)과 정교수(직급)가 같은 필드에 혼재",
              result: "인재 필터링 오류",
            },
            {
              title: "현행화율",
              stat: "44.6%",
              desc: "자발적 현행화 3.3% — 정보 절반 이상이 오래됨",
              result: "추천 결과 신뢰 저하",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                background: "#fafaf8",
                borderRadius: 10,
                padding: 16,
                border: "1px solid #e8e6e0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 600 }}>
                  {item.title}
                </span>
                <span
                  style={{
                    background: "#fef3c7",
                    color: "#92400e",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "2px 8px",
                    borderRadius: 4,
                  }}
                >
                  {item.stat}
                </span>
              </div>
              <div style={{ fontSize: 12, color: "#666", marginBottom: 10 }}>
                {item.desc}
              </div>
              <div
                style={{
                  background: "#fef2f2",
                  borderRadius: 4,
                  padding: "4px 8px",
                  fontSize: 12,
                  color: "#991b1b",
                  fontWeight: 500,
                }}
              >
                결과: {item.result}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: "#1a1a1a",
            borderRadius: 10,
            padding: 16,
            marginTop: 16,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 15, color: "#fff", fontWeight: 600 }}>
            "홍길동 + 서울대학교"로 검색 → DB에 "서울大學校"로 등록 →{" "}
            <span style={{ color: "#f87171" }}>매칭 실패</span>
          </div>
        </div>
      </div>

      <SectionDivider />

      {/* Section 3: AI connection */}
      <div style={{ padding: "48px 24px" }}>
        <SectionLabel>AI CONNECTION</SectionLabel>
        <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 8px" }}>
          1차년도는 AI의 기초공사
        </h2>
        <p style={{ fontSize: 14, color: "#888", margin: "0 0 24px" }}>
          AI 모델은 2차년도에 개발·연결하지만, 학습 품질은 1차년도에 결정된다
        </p>

        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          {[
            {
              title: "분류체계 재설계\n+ 39만명 재분류",
              role: "AI 학습 레이블",
              desc: 'AI가 "데이터베이스 전문가"라고 추천하려면 분류가 정확해야 한다',
            },
            {
              title: "기관·직위\n코드화",
              role: "AI 학습 피처",
              desc: '"정무직에 어떤 분야 인재가 갔는가" 패턴 추출 — 코드 없으면 불가',
            },
            {
              title: "인물정보 39만건\n표준화 이관",
              role: "벡터 임베딩 소스",
              desc: "비표준이면 같은 기관이 별개 엔티티로 임베딩되어 검색 정확도 저하",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{ flex: 1, display: "flex", flexDirection: "column" }}
            >
              <div
                style={{
                  background: "#f8fdf9",
                  borderRadius: 10,
                  padding: 14,
                  border: "1px solid #d1fae5",
                  flex: 1,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      background: "#059669",
                      color: "#fff",
                      fontSize: 10,
                      fontWeight: 600,
                      padding: "2px 8px",
                      borderRadius: 10,
                    }}
                  >
                    1차
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {item.title}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "#555" }}>{item.desc}</div>
              </div>
              <div
                style={{
                  textAlign: "center",
                  padding: "6px 0",
                  fontSize: 12,
                  color: "#8b7355",
                  fontWeight: 600,
                }}
              >
                {item.role}
              </div>
              <div
                style={{ textAlign: "center", color: "#8b7355", fontSize: 16 }}
              >
                ↓
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: "#fdf8fa",
            borderRadius: 10,
            padding: 16,
            border: "2px solid #d4537e",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <PillBadge color="#d4537e">2차년도 AI</PillBadge>
            <span style={{ fontSize: 14, fontWeight: 600 }}>
              깨끗한 데이터 위에서 모델 개발 → 플랫폼 연결
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 10,
            }}
          >
            {[
              {
                name: "AI 인재추천 모델",
                desc: "직위별 맞춤형 자동추천, 적합도 산출",
              },
              {
                name: "LLM+RAG 대화형 검색",
                desc: "문장형 자연어 검색, 추천사유 자동 제시",
              },
              {
                name: "생성형AI 요약보고서",
                desc: "인물정보 구조화, 표준형 보고서 자동생성",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: 8,
                  padding: 10,
                  border: "1px solid #f5d0e0",
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#d4537e",
                    marginBottom: 2,
                  }}
                >
                  {item.name}
                </div>
                <div style={{ fontSize: 11, color: "#666" }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginTop: 16,
          }}
        >
          <div
            style={{
              background: "#fef2f2",
              borderRadius: 8,
              padding: 14,
              borderLeft: "3px solid #dc2626",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#991b1b",
                marginBottom: 4,
              }}
            >
              1차에 데이터 정비 안 하면
            </div>
            <div style={{ fontSize: 12, color: "#7f1d1d" }}>
              더러운 데이터로 모델 개발 → 정비 후 재학습 → 테스트 재수행 →{" "}
              <strong>이중 작업 + 일정 지연</strong>
            </div>
          </div>
          <div
            style={{
              background: "#f0fdf4",
              borderRadius: 8,
              padding: 14,
              borderLeft: "3px solid #059669",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#166534",
                marginBottom: 4,
              }}
            >
              1차에 데이터 정비 완료하면
            </div>
            <div style={{ fontSize: 12, color: "#14532d" }}>
              2차 Day 1부터 바로 학습 시작 → 학습·검증·튜닝 여유 확보 →{" "}
              <strong>시험운영 전 품질 보장</strong>
            </div>
          </div>
        </div>
      </div>

      <SectionDivider />

      {/* Section 4: Comparison table */}
      <div style={{ padding: "48px 24px" }}>
        <SectionLabel>COMPARISON</SectionLabel>
        <h2 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 24px" }}>
          원안 vs 제안 — 핵심 차이
        </h2>

        <div
          style={{
            borderRadius: 10,
            overflow: "hidden",
            border: "1px solid #e8e6e0",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "160px 1fr 1fr",
            }}
          >
            <div
              style={{
                padding: 12,
                background: "#f5f5f0",
                fontWeight: 600,
                fontSize: 12,
                color: "#666",
              }}
            >
              비교 항목
            </div>
            <div
              style={{
                padding: 12,
                background: "#fef2f2",
                fontWeight: 600,
                fontSize: 12,
                color: "#991b1b",
              }}
            >
              RFP 원안
            </div>
            <div
              style={{
                padding: 12,
                background: "#f0fdf4",
                fontWeight: 600,
                fontSize: 12,
                color: "#166534",
              }}
            >
              제안 전략
            </div>
          </div>
          {[
            {
              item: "1차년도 결과물",
              old: "설계 문서 + 급조된 국민추천제",
              neo: "깨끗한 데이터 + 완전한 국민추천제 + AI 학습 기반",
            },
            {
              item: "데이터 이관 시점",
              old: "2차년도 후반 (AI와 동시)",
              neo: "1차: 핵심 39만건 선행 / 2차: 상세 이력 + 연계",
            },
            {
              item: "국민추천제 DB",
              old: "현행 2세대 DB (비표준)",
              neo: "차세대 DB (표준화·코드화 완료)",
            },
            {
              item: "AI 학습 데이터",
              old: "2차에 클렌징+학습 동시 → 재학습",
              neo: "1차 정비 완료 → 2차 Day1 학습 가능",
            },
            {
              item: "2차년도 표현",
              old: '"고도화" — 범위 모호',
              neo: "AP 단위 독립 구현 — Yes/No 검증",
            },
            {
              item: "연속성 논리",
              old: "1차 설계 → 2차 구현 (단절)",
              neo: "1차 산출물 = 2차의 입력값 (체인)",
            },
          ].map((row, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "160px 1fr 1fr",
                borderTop: "1px solid #e8e6e0",
              }}
            >
              <div
                style={{
                  padding: 12,
                  background: i % 2 === 0 ? "#fafaf8" : "#fff",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {row.item}
              </div>
              <div
                style={{
                  padding: 12,
                  background: i % 2 === 0 ? "#fffbfb" : "#fff",
                  fontSize: 12,
                  color: "#991b1b",
                }}
              >
                {row.old}
              </div>
              <div
                style={{
                  padding: 12,
                  background: i % 2 === 0 ? "#f8fdf9" : "#fff",
                  fontSize: 12,
                  color: "#166534",
                  fontWeight: 500,
                }}
              >
                {row.neo}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: "#1a1a1a",
            borderRadius: 10,
            padding: 20,
            marginTop: 20,
          }}
        >
          <div style={{ fontSize: 12, color: "#8b7355", fontWeight: 600, letterSpacing: 2, marginBottom: 14, textAlign: "center" }}>
            이 전략이 직접 응답하는 평가 기준
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {[
              {
                label: "추진전략의 창의성·타당성",
                desc: "연도별 산출물 의존성 체인으로 실행력 입증",
              },
              {
                label: "데이터 전환 계획의 타당성",
                desc: "이관 대상·시점·검증 방법을 단계별로 분리 제시",
              },
              {
                label: "AI 적용기술의 실현가능성",
                desc: "정비된 데이터 품질이 모델 학습 품질을 결정하는 논리 구조",
              },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 13,
                    color: "#fff",
                    fontWeight: 500,
                  }}
                >
                  {item.label}
                </div>
                <div style={{ fontSize: 11, color: "#888", marginTop: 4, lineHeight: 1.5 }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionDivider />

      {/* Footer */}
      <div style={{ padding: "48px 24px 64px", textAlign: "center" }}>
        <h2
          style={{
            fontSize: 24,
            fontWeight: 700,
            lineHeight: 1.5,
            margin: "0 0 24px",
          }}
        >
          1차년도에 데이터를 정비해서
          <br />
          서비스도 돌리고 AI 학습 기반도 만든다
        </h2>
        <p style={{ fontSize: 15, color: "#888", margin: "0 0 32px" }}>
          2차년도는 그 기반 위에서 AI 모델을 개발하고 플랫폼 전체를 완성한다
        </p>
        <div
          style={{
            display: "inline-flex",
            gap: 16,
            background: "#fafaf8",
            borderRadius: 10,
            padding: "20px 32px",
            border: "1px solid #e8e6e0",
            textAlign: "left",
          }}
        >
          {[
            {
              num: "01",
              title: "데이터 먼저",
              desc: "핵심 데이터를 1차에 이관",
            },
            {
              num: "02",
              title: "고도화 금지",
              desc: "AP 단위로 명확히 분리",
            },
            {
              num: "03",
              title: "AI는 2차 집중",
              desc: "깨끗한 데이터 위에서 개발",
            },
          ].map((item, i) => (
            <div key={i} style={{ minWidth: 160 }}>
              <div
                style={{ fontSize: 18, fontWeight: 700, color: "#8b7355" }}
              >
                {item.num}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                {item.title}
              </div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, fontSize: 12, color: "#bbb" }}>
          2026.03.25 · 내부 회의용 · 차세대 국가인재DB 사업
        </div>
      </div>
    </div>
  );
}
