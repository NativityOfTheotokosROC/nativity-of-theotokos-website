import Link from "next/link";
import {
	SiWhatsapp as WhatsApp,
	SiInstagram as Instagram,
	SiYoutube as Youtube,
	SiFacebook as Facebook,
	SiGithub as Github,
	SiX as X,
	SiTelegram as Telegram,
} from "@icons-pack/react-simple-icons";
import { Mail as Email, Globe as Other } from "lucide-react";
import { newReadonlyModel } from "@mvc-react/mvc";
import {
	ConditionalComponent,
	ModeledVoidComponent,
} from "@mvc-react/components";
import { JSX } from "react";
import { SocialLinkModel } from "../../models/social-link";

const SocialLink = function ({ model }) {
	const { details } = model.modelView;

	return (
		<a href={details.link} title={details.type} target="_blank">
			<ConditionalComponent
				model={newReadonlyModel({
					condition: details.type,
					components: new Map<typeof details.type, () => JSX.Element>(
						[
							["Facebook", () => <Facebook size={20} />],
							["Email", () => <Email size={20} />],
							["GitHub", () => <Github size={20} />],
							["Instagram", () => <Instagram size={20} />],
							["WhatsApp", () => <WhatsApp size={20} />],
							["Telegram", () => <Telegram size={20} />],
							["X", () => <X size={20} />],
							["YouTube", () => <Youtube size={20} />],
						],
					),
					FallbackComponent: () => <Other size={20} />,
				})}
			/>
		</a>
	);
} as ModeledVoidComponent<SocialLinkModel>;

export default SocialLink;
