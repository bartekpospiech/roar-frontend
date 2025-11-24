import { chakra, Container, Heading, Stack, Text } from '@roar/ui'

export const PrivacyStatement = () => {
  return (
    <Container mt={10}>
      <Stack gap={6}>
        <Heading as={'h2'} fontSize={'3xl'}>
          CLIQ Web Manager Privacy Statement
        </Heading>
        <Text>
          This Privacy Statement explains how and why ASSA ABLOY will process personal data when you use the CLIQ Web
          Manager (“CWM”).
        </Text>
        <Text>
          Although ASSA ABLOY provides CWM, we do so on behalf of other companies which install or maintain CLIQ
          systems. Where ASSA ABLOY provides CWM as a service and host data on behalf of these companies, the companies
          are the ‘data controllers’ of the personal data you provide in order to use the CLIQ system (including CWM)
          and they are responsible for making sure your personal data is used in accordance with relevant data
          protection laws.
        </Text>
        <Text>
          As ASSA ABLOY acts on behalf of these companies, we are a ‘data processor’, and only process your personal
          data under the instruction of the data controller.
        </Text>
        <Text>
          Where ASSA ABLOY provides CWM as a software product which is hosted locally by a company, ASSA ABLOY has no
          access to and does not process any personal data, and this Privacy Statement does not apply.
        </Text>
        <Text>
          You should direct any privacy inquiries, including any requests to exercise your data protection rights, to
          the data controller. ASSA ABLOY is not responsible for the privacy practices of our customers, which may
          differ from those set forth in this Privacy Statement.
        </Text>
        <Text>
          We respect your right to privacy and are committed to following applicable data protection rules to safeguard
          your rights. We want to make sure that you understand the type of information collected about you on behalf of
          the data controller, how it is used and how we protect it.
        </Text>
        <Text>
          This privacy statement describes:
          <br /> • The information collected;
          <br /> • How information is collected;
          <br /> • Purpose for processing your information;
          <br /> • Who we may disclose information to;
          <br /> • Period of retention and use;
          <br /> • Your rights;
          <br /> • Contacts; and
          <br /> • How we can make changes to this notice.
        </Text>

        <Text fontStyle="italic">The information collected</Text>
        <Text>
          The following information may be collected when creating an administrator account for the CWM and using the
          CWM system:
        </Text>
        <Text>
          • Your name, email and/or telephone number <br />
          • Audit trails and log files of usage of the CWM system <br />• Information related to usage and performance
          of the CWM system.
        </Text>
        <Text fontStyle="italic">How information is collected</Text>
        <Text>Information is collected when an administrator account is created</Text>
        <Text fontStyle="italic">Purpose for processing your information</Text>
        <Text>
          ASSA ABLOY, on behalf of the data controller, will process personal data for the following purposes:
        </Text>
        <Text>
          • For security purposes to protect the integrity of the CWM system and any data stored by ASSA ABLOY on behalf
          of the data controller. <br />• To set up and manage your system, for example by sending you log in details,
          system status or pending access right changes.
        </Text>
        <Text fontStyle="italic">Who we may disclose information to</Text>
        <Text>
          We may disclose information for the purposes set out above to: <br />
          • The data controller <br />
          • Third parties on the instruction of your data controller <br />
          • To other organisations of the ASSA ABLOY Group to the extent necessary to support the operation of the CWM
          system <br />
          • To third parties which provide support services connected to CLIQ products and services, but only to the
          extent necessary to provide these services, for example, to cloud hosting providers who may store personal
          data on our behalf <br />• When required by law or as lawfully ordered by a court or authority of competent
          jurisdiction, and/or; <br />• To a buyer or a potential future buyer of our business.
        </Text>
        <Text fontStyle="italic">Period of retention and use</Text>
        <Text>
          We retain information on instructions of the data controller until the relationship with the data controller
          is terminated or if the data controller instructs us to delete the information. If instructed by the data
          controller, we will delete the information without undue delay.
        </Text>
        <Text fontStyle="italic">Your rights</Text>
        <Text>
          You should refer to the data controller’s privacy notice to find out what your rights are. If you want to make
          a request in relation to the processing of your personal data, you should make the request of your data
          controller.
        </Text>
        <Text fontStyle="italic">Contacts</Text>
        <Text>
          If you have any complaints about the way in which the personal data is being processed you should contact the
          data controller, but you also have the right to lodge a complaint with the Data Protection Authority of your
          country: <br /> • If you are in the UK, you can refer your complaint to the Information Commissioner’s Office
          at{' '}
          <chakra.a href="https://ico.org.uk/" color="primary.light" target="_blank" rel="noopener noreferrer">
            Information Commissioner's Office (ICO)
          </chakra.a>
          <br />• If you are in Switzerland, you can refer your complaint to the Federal Data Protection and Information
          Commissioner at{' '}
          <chakra.a
            href="https://www.edoeb.admin.ch/en"
            color="primary.light"
            target="_blank"
            rel="noopener noreferrer"
          >
            Startseite (admin.ch){' '}
          </chakra.a>
          <br />• If you are in another country within the EU, please refer to the list of regulators for contact
          details which can be found at{' '}
          <chakra.a
            href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
            rel="noopener noreferrer"
            color="primary.light"
            target="_blank"
          >
            Our Members | European Data Protection Board (europa.eu).
          </chakra.a>
          <br />
          Questions to ASSA ABLOY can be directed to{' '}
          <chakra.a
            href="mailto:gc.privacy@assaabloy.com"
            color="primary.light"
            target="_blank"
            rel="noopener noreferrer"
          >
            gc.privacy@assaabloy.com
          </chakra.a>
          .
        </Text>
        <Text fontStyle="italic">How can we make changes to this privacy statement?</Text>
        <Text>
          We may update this privacy statement from time to time in response to changing legal, regulatory or
          operational requirements. We will notify you of any such changes (including when they will take effect). Your
          continued use of the app after any such updates take effect will constitute acceptance of those changes. If
          you do not accept any updates to this privacy notice, you should stop using this app.
        </Text>
        <Text fontStyle="italic">Version</Text>
        <Text pb={10}>2.0 May 2025</Text>
      </Stack>
    </Container>
  )
}
