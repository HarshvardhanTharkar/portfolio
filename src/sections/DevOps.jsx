import { useState } from "react";
import { motion } from "framer-motion";
import {
  SiDocker,
  SiJenkins,
  SiTerraform,
  SiLinux,
  SiGithub,
} from "react-icons/si";
import { FaShieldAlt } from "react-icons/fa";

import { useInView } from "../hooks/useInView";
import SectionHeader from "../components/SectionHeader";
import AwsIcon from "../components/AwsIcon";

const PIPELINE = [
  {
    id: "github",
    label: "GitHub",
    sub: "Source & Webhooks",
    Icon: SiGithub,
    color: "#E2E8F0",
    detail:
      "Code push triggers Jenkins via webhook. Pull request checks enforce quality gates before merge.",
  },
  {
    id: "jenkins",
    label: "Jenkins",
    sub: "CI Orchestration",
    Icon: SiJenkins,
    color: "#D33833",
    detail:
      "Declarative Jenkinsfile runs build, test, SonarQube scan, Docker build, ECR push, and EC2 deploy — all automated.",
  },
  {
    id: "sonar",
    label: "SonarQube",
    sub: "Code Quality",
    Icon: FaShieldAlt,
    color: "#4E9BCD",
    detail:
      "Static analysis catches bugs, vulnerabilities, and code smells. Pipeline fails fast on quality gate breach.",
  },
  {
    id: "docker",
    label: "Docker",
    sub: "Containerization",
    Icon: SiDocker,
    color: "#2496ED",
    detail:
      "Multi-stage Dockerfiles minimize image size. Trivy scans the final image for OS and dependency vulnerabilities.",
  },
  {
    id: "ecr",
    label: "Amazon ECR",
    sub: "Image Registry",
    Icon: null,
    isAws: true,
    color: "#FF9900",
    detail:
      "Versioned Docker images pushed to ECR with build number tags. Immutable artifacts ready for any environment.",
  },
  {
    id: "ec2",
    label: "AWS EC2",
    sub: "Deploy & Run",
    Icon: null,
    isAws: true,
    color: "#FF9900",
    detail:
      "EC2 instances pull the latest image from ECR and restart containers. VPC, security groups, and IAM managed by Terraform.",
  },
];

const TOOLS = [
  {
    name: "Docker",
    Icon: SiDocker,
    color: "#2496ED",
    desc: "Containerized every project for consistent environments across dev and prod.",
  },
  {
    name: "Jenkins",
    Icon: SiJenkins,
    color: "#D33833",
    desc: "Declarative Pipelines for automated build, test, and deployment workflows.",
  },
  {
    name: "Terraform",
    Icon: SiTerraform,
    color: "#7B42BC",
    desc: "Infrastructure as Code for AWS — VPC, EC2, security groups, IAM roles.",
  },
  {
    name: "AWS",
    Icon: null,
    isAws: true,
    color: "#FF9900",
    desc: "EC2, ECR, VPC — production deployments on AWS with proper networking.",
  },
  {
    name: "Linux",
    Icon: SiLinux,
    color: "#FCC624",
    desc: "Daily-driver for development. SSH, bash scripting, cron, systemd services.",
  },
  {
    name: "SonarQube",
    Icon: FaShieldAlt,
    color: "#4E9BCD",
    desc: "Integrated SAST into CI pipelines for automated code quality enforcement.",
  },
];

export default function DevOps() {
  const [active, setActive] = useState("jenkins");
  const [ref, inView] = useInView();

  const activeStep = PIPELINE.find((s) => s.id === active);

  return (
    <section id="devops" className="section-padding">
      <div className="section-container">
        <SectionHeader
          label="// DevOps & Cloud"
          title="From commit to production"
          subtitle="Every project ships through an automated pipeline. Here's what the full path looks like."
        />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-6 md:p-8 mb-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {PIPELINE.map((step, i) => {
              const isActive = active === step.id;

              return (
                <div key={step.id} className="flex items-center gap-2">
                  <button
                    onClick={() => setActive(step.id)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-200 min-w-[80px] ${
                      isActive
                        ? "border-cyan-500/40 bg-cyan-500/5"
                        : "border-border-subtle bg-bg-elevated hover:border-border-active"
                    }`}
                  >
                    {step.isAws ? (
                      <AwsIcon
                        size={22}
                        color={isActive ? step.color : "#475569"}
                      />
                    ) : (
                      <step.Icon
                        size={22}
                        style={{
                          color: isActive ? step.color : "#475569",
                        }}
                      />
                    )}

                    <span
                      className={`text-xs font-mono font-medium ${
                        isActive
                          ? "text-text-primary"
                          : "text-text-muted"
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>

                  {i < PIPELINE.length - 1 && (
                    <div className="hidden sm:block">
                      <svg
                        width="24"
                        height="12"
                        viewBox="0 0 24 12"
                        fill="none"
                      >
                        <line
                          x1="0"
                          y1="6"
                          x2="20"
                          y2="6"
                          stroke="#2A2A45"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                        />
                        <polyline
                          points="16,2 22,6 16,10"
                          stroke="#2A2A45"
                          strokeWidth="1.5"
                          fill="none"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-bg-elevated rounded-xl p-5 border border-border-subtle"
          >
            <div className="flex items-center gap-3 mb-2">
              {activeStep?.isAws ? (
                <AwsIcon size={18} color={activeStep.color} />
              ) : (
                <activeStep.Icon
                  size={18}
                  style={{ color: activeStep.color }}
                />
              )}

              <span className="font-display font-semibold text-text-primary">
                {activeStep.label}
              </span>

              <span className="text-xs text-text-muted font-mono">
                — {activeStep.sub}
              </span>
            </div>

            <p className="text-text-secondary text-sm leading-relaxed">
              {activeStep.detail}
            </p>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.2 + i * 0.08 }}
              className="glass-card rounded-xl p-5 flex items-start gap-4 hover:border-border-active transition-all duration-300"
            >
              <div
                className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                style={{
                  background: `${tool.color}15`,
                  border: `1px solid ${tool.color}25`,
                }}
              >
                {tool.isAws ? (
                  <AwsIcon size={20} color={tool.color} />
                ) : (
                  <tool.Icon
                    size={20}
                    style={{ color: tool.color }}
                  />
                )}
              </div>

              <div>
                <h3 className="font-display font-semibold text-text-primary text-sm mb-1">
                  {tool.name}
                </h3>

                <p className="text-text-secondary text-xs leading-relaxed">
                  {tool.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}