import { cn } from "@/lib/utils";
import type { Member } from "@/lib/committee";

/** Photo, or a blue-tinted avatar placeholder when the member has none. Caller sets the size via className. */
export function MemberPhoto({ member, className }: { member: Pick<Member, "name" | "src">; className?: string }) {
  if (member.src) {
    return <img alt={member.name} src={member.src} className={cn("object-cover object-top", className)} />;
  }
  return (
    <div role="img" aria-label={`${member.name} (photo not available)`} className={cn("relative isolate overflow-hidden bg-gradient-to-b from-[#F6F8FC] to-[#D9E1F1]", className)}>
      <img src="/commitee_members/placeholder-woman.png" alt="" className="mix-blend-multiply absolute inset-x-0 bottom-0 h-full w-full origin-bottom scale-[1.2] object-contain object-bottom" />
      <div className="absolute inset-0 bg-[#5F7FC4] opacity-35 mix-blend-color" />
    </div>
  );
}
